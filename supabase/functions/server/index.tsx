import { Hono } from "npm:hono";
import { cors } from "npm:hono/cors";
import { logger } from "npm:hono/logger";
import { createClient } from "npm:@supabase/supabase-js@2.45.1";
import * as kv from "./kv_store.tsx";

const app = new Hono();

// Enable logger with console log
app.use('*', logger(console.log));

// Enable robust CORS
app.use(
  "/*",
  cors({
    origin: "*",
    allowHeaders: ["Content-Type", "Authorization", "X-Client-Info", "apikey", "Apikey"],
    allowMethods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    exposeHeaders: ["Content-Length"],
    maxAge: 600,
  }),
);

// Global Error Handler
app.onError((err, c) => {
  console.error("Global server error:", err);
  return c.json({ 
    error: "Internal Server Error", 
    message: err.message,
    details: err.stack 
  }, 500);
});

const supabaseUrl = Deno.env.get('SUPABASE_URL') || '';
const supabaseServiceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') || '';
const supabaseAnonKey = Deno.env.get('SUPABASE_ANON_KEY') || '';

// Admin client for DB operations
const supabase = createClient(supabaseUrl, supabaseServiceKey, {
  auth: {
    persistSession: false,
    autoRefreshToken: false,
  },
});

// User client for verifying JWTs
const supabaseAuth = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    persistSession: false,
    autoRefreshToken: false,
  },
});

// Auth Middleware
const authMiddleware = async (c: any, next: any) => {
  try {
    const authHeader = c.req.header("Authorization");
    if (!authHeader) {
      console.log("[AUTH] Missing Authorization header");
      return c.json({ error: "[AUTH_ERROR] Missing Authorization header" }, 401);
    }

    const match = authHeader.match(/^Bearer\s+(.+)$/i);
    if (!match) {
      console.log("[AUTH] Invalid Authorization format");
      return c.json({ error: "[AUTH_ERROR] Invalid Authorization format" }, 401);
    }

    const token = match[1];
    
    // Use the anon client to verify the user token
    const { data: { user }, error } = await supabaseAuth.auth.getUser(token);
    
    if (error || !user) {
      console.log("[AUTH] Verification failed:", error?.message);
      // Fallback: If anon client fails, try the service role client 
      // sometimes useful if the token has elevated permissions
      const { data: { user: adminUser }, error: adminError } = await supabase.auth.getUser(token);
      
      if (adminError || !adminUser) {
        return c.json({ error: `[AUTH_ERROR] Unauthorized: ${error?.message || adminError?.message || 'Invalid Session'}` }, 401);
      }
      c.set("user", adminUser);
    } else {
      c.set("user", user);
    }

    await next();
  } catch (err: any) {
    console.log("[AUTH] Exception:", err.message);
    return c.json({ error: `[SERVER_AUTH_EXCEPTION] ${err.message}` }, 500);
  }
};

// Admin Auth Middleware
const adminAuthMiddleware = async (c: any, next: any) => {
  try {
    const authHeader = c.req.header("Authorization");
    if (!authHeader) {
      console.log("[ADMIN_AUTH] Missing Authorization header");
      return c.json({ error: "[AUTH_ERROR] Missing Authorization header" }, 401);
    }

    const match = authHeader.match(/^Bearer\s+(.+)$/i);
    if (!match) {
      return c.json({ error: "[AUTH_ERROR] Invalid Authorization format" }, 401);
    }

    const token = match[1];
    
    // Use the anon client for user verification first
    const { data: { user }, error } = await supabaseAuth.auth.getUser(token);
    let finalUser = user;

    if (error || !user) {
      console.log("[ADMIN_AUTH] Anon auth failed, trying service role...");
      const { data: { user: adminUser }, error: adminError } = await supabase.auth.getUser(token);
      if (adminError || !adminUser) {
        return c.json({ error: `[AUTH_ERROR] Unauthorized: ${error?.message || adminError?.message || 'Invalid Session'}` }, 401);
      }
      finalUser = adminUser;
    }

    const isAdmin = finalUser.user_metadata?.role === 'admin' || 
                    finalUser.email === 'admin@fitpath.com' || 
                    finalUser.app_metadata?.role === 'admin';

    if (!isAdmin) {
      console.log("[ADMIN_AUTH] Forbidden access attempt by:", finalUser.email);
      return c.json({ error: "Forbidden: Admin access required" }, 403);
    }

    c.set("user", finalUser);
    await next();
  } catch (err: any) {
    console.log("[ADMIN_AUTH] Exception:", err.message);
    return c.json({ error: `[SERVER_ADMIN_AUTH_EXCEPTION] ${err.message}` }, 500);
  }
};

// --- Handlers ---

const signupHandler = async (c: any) => {
  try {
    const body = await c.req.json();
    const { email, password, name, role } = body;
    const { data, error } = await supabase.auth.admin.createUser({
      email,
      password,
      user_metadata: { name, role: role || 'user' },
      email_confirm: true
    });
    if (error) throw error;
    return c.json({ user: data.user });
  } catch (err: any) {
    console.log("Signup error:", err.message);
    return c.json({ error: err.message }, 400);
  }
};

const logWorkoutHandler = async (c: any) => {
  console.log("[ZENITH_SERVER] Received protocol log request");
  try {
    const user = c.get("user");
    let body;
    try {
      body = await c.req.json();
      console.log("[ZENITH_SERVER] Payload:", body);
    } catch (e) {
      console.log("[ZENITH_SERVER] JSON parsing error:", e.message);
      return c.json({ error: "[SERVER_ERR] Invalid JSON payload" }, 400);
    }

    const { workoutName, duration, intensity } = body;
    
    if (!workoutName || !duration) {
      return c.json({ error: "Protocol name and duration are required" }, 400);
    }

    const workoutId = crypto.randomUUID();
    const workoutData = { 
      id: workoutId, 
      userId: user.id, 
      email: user.email || 'unknown', 
      name: user.user_metadata?.name || (user.email ? user.email.split('@')[0] : 'Athlete'),
      workoutName, 
      duration, 
      intensity: intensity || 'MEDIUM', 
      createdAt: new Date().toISOString() 
    };
    
    await kv.set(`user_workout:${user.id}:${workoutId}`, workoutData);
    console.log(`Protocol logged for user ${user.id}: ${workoutName}`);
    
    return c.json({ success: true, workout: workoutData });
  } catch (err: any) {
    console.log("Log workout exception:", err.message);
    return c.json({ error: `Server exception: ${err.message}` }, 500);
  }
};

const getUserWorkoutsHandler = async (c: any) => {
  try {
    const user = c.get("user");
    const workouts = await kv.getByPrefix(`user_workout:${user.id}:`);
    return c.json({ 
      workouts: (workouts || []).sort((a: any, b: any) => 
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      ) 
    });
  } catch (err: any) {
    console.log("Get workouts error:", err.message);
    return c.json({ error: err.message }, 400);
  }
};

const logLoginHandler = async (c: any) => {
  try {
    const user = c.get("user");
    const loginId = crypto.randomUUID();
    const loginData = { 
      id: loginId, 
      userId: user.id, 
      email: user.email || 'unknown', 
      name: user.user_metadata?.name || (user.email ? user.email.split('@')[0] : 'Athlete'),
      workoutName: 'NEURAL_HANDSHAKE_INITIALIZED', 
      duration: '00:00', 
      intensity: 'AUTH', 
      createdAt: new Date().toISOString(),
      isLogin: true
    };
    await kv.set(`user_login:${user.id}:${loginId}`, loginData);
    return c.json({ success: true });
  } catch (err: any) {
    console.log("Log login error:", err.message);
    return c.json({ error: err.message }, 400);
  }
};

const adminStatsHandler = async (c: any) => {
  try {
    const [allWorkouts, allLogins, userListResponse] = await Promise.all([
      kv.getByPrefix("user_workout:"),
      kv.getByPrefix("user_login:"),
      supabase.auth.admin.listUsers()
    ]);
    
    if (userListResponse.error) throw userListResponse.error;
    const users = userListResponse.data?.users || [];

    const stats = {
      totalUsers: users.length,
      activeAthletes: users.filter(u => u.last_sign_in_at && new Date(u.last_sign_in_at).getTime() > Date.now() - 7 * 24 * 60 * 60 * 1000).length,
      workoutsLogged: (allWorkouts || []).length,
      platformUptime: '99.98%'
    };

    const combinedLogs = [...(allWorkouts || []), ...(allLogins || [])]
      .sort((a: any, b: any) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
      .slice(0, 20)
      .map((w: any) => ({
        user: w.name || w.email || 'Athlete',
        email: w.email || 'N/A',
        userId: w.userId || 'N/A',
        workoutName: w.workoutName || 'Unknown Protocol',
        duration: w.duration || '0:00',
        intensity: w.intensity || 'Medium',
        timestamp: w.createdAt,
        isLogin: w.isLogin || false
      }));

    return c.json({ stats, recentLogs: combinedLogs });
  } catch (err: any) {
    console.log("Admin stats error:", err.message);
    return c.json({ error: err.message }, 500);
  }
};

const listUsersHandler = async (c: any) => {
  try {
    const { data: { users }, error } = await supabase.auth.admin.listUsers();
    if (error) throw error;
    
    // Enrich users with their latest workout if available
    const allWorkouts = await kv.getByPrefix("user_workout:");
    const enrichedUsers = users.map(user => {
      const userWorkouts = (allWorkouts || []).filter((w: any) => w.userId === user.id);
      const latestWorkout = userWorkouts.sort((a: any, b: any) => 
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      )[0];
      
      return {
        id: user.id,
        email: user.email,
        name: user.user_metadata?.name || user.email?.split('@')[0] || 'Unknown',
        lastSignIn: user.last_sign_in_at,
        createdAt: user.created_at,
        latestActivity: latestWorkout ? latestWorkout.workoutName : 'NO_RECENT_PROTOCOL',
        status: user.last_sign_in_at && new Date(user.last_sign_in_at).getTime() > Date.now() - 15 * 60 * 1000 ? 'ONLINE' : 'OFFLINE'
      };
    });

    return c.json({ users: enrichedUsers });
  } catch (err: any) {
    console.log("List users error:", err.message);
    return c.json({ error: err.message }, 500);
  }
};

const seedDataHandler = async (c: any) => {
  try {
    const athletes = [
      { name: 'Jaxon Storm', email: 'jaxon@storm.com', workout: 'NEURAL_STRENGTH_BETA' },
      { name: 'Nova Blade', email: 'nova@blade.io', workout: 'VO2_MAX_ZENITH' },
      { name: 'Kai Ryker', email: 'kai@ryker.net', workout: 'CORE_STABILITY_ALPHA' },
      { name: 'Luna Vance', email: 'luna@vance.com', workout: 'HYPER_FLEX_SYNC' },
      { name: 'Silas Vane', email: 'silas@vane.org', workout: 'NEURAL_RECOVERY_MOD' }
    ];

    for (const athlete of athletes) {
      // 1. Create or verify user in Auth
      const { data: userData, error: authError } = await supabase.auth.admin.createUser({
        email: athlete.email,
        password: 'athlete-password-123',
        user_metadata: { name: athlete.name, role: 'user' },
        email_confirm: true
      });

      // If user exists, we continue to seed logs
      const userId = userData?.user?.id || (await supabase.auth.admin.listUsers()).data.users.find(u => u.email === athlete.email)?.id;
      
      if (userId) {
        // 2. Seed a workout log
        const workoutId = crypto.randomUUID();
        const workoutData = { 
          id: workoutId, 
          userId, 
          email: athlete.email, 
          name: athlete.name,
          workoutName: athlete.workout, 
          duration: '45:00', 
          intensity: 'HIGH', 
          createdAt: new Date(Date.now() - Math.random() * 1000000).toISOString() 
        };
        await kv.set(`user_workout:${userId}:${workoutId}`, workoutData);

        // 3. Seed a login log
        const loginId = crypto.randomUUID();
        await kv.set(`user_login:${userId}:${loginId}`, {
          id: loginId,
          userId,
          email: athlete.email,
          name: athlete.name,
          workoutName: 'NEURAL_HANDSHAKE_INITIALIZED',
          duration: '00:00',
          intensity: 'AUTH',
          createdAt: new Date().toISOString(),
          isLogin: true
        });
      }
    }

    return c.json({ success: true, message: 'PLATFORM_INITIALIZED: Athlete nodes and protocol logs synchronized.' });
  } catch (err: any) {
    console.log("Seeding error:", err.message);
    return c.json({ error: err.message }, 500);
  }
};

// --- Routes Registration ---
const prefix = "/make-server-89d9fedf";

// Standard routes with and without prefix for maximum compatibility
const routes = [
  { method: 'post', path: '/signup', handler: signupHandler },
  { method: 'post', path: '/seed-data', handler: seedDataHandler, middleware: adminAuthMiddleware },
  { method: 'get', path: '/get-workouts', handler: getUserWorkoutsHandler, middleware: authMiddleware },
  { method: 'get', path: '/admin-stats', handler: adminStatsHandler, middleware: adminAuthMiddleware },
  { method: 'get', path: '/list-users', handler: listUsersHandler, middleware: adminAuthMiddleware },
  { method: 'post', path: '/log-workout', handler: logWorkoutHandler, middleware: authMiddleware },
  { method: 'post', path: '/log-login', handler: logLoginHandler, middleware: authMiddleware },
  { method: 'get', path: '/health', handler: (c: any) => c.json({ status: "ok" }) },
];

routes.forEach(route => {
  const paths = [route.path, `${prefix}${route.path}`];
  paths.forEach(p => {
    if (route.method === 'post') {
      if (route.middleware) app.post(p, route.middleware, route.handler);
      else app.post(p, route.handler);
    } else {
      if (route.middleware) app.get(p, route.middleware, route.handler);
      else app.get(p, route.handler);
    }
  });
});

Deno.serve(app.fetch);
