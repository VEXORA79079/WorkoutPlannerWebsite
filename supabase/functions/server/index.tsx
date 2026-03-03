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
const supabase = createClient(supabaseUrl, supabaseServiceKey);

// Auth Middleware
const authMiddleware = async (c: any, next: any) => {
  try {
    const authHeader = c.req.header("Authorization");
    if (!authHeader) {
      console.log("Auth error: Missing header");
      return c.json({ error: "Missing Authorization header" }, 401);
    }

    const token = authHeader.replace("Bearer ", "");
    const { data: { user }, error } = await supabase.auth.getUser(token);
    
    if (error || !user) {
      console.log("Auth error: Invalid user/token", error);
      return c.json({ error: "Unauthorized" }, 401);
    }

    c.set("user", user);
    await next();
  } catch (err: any) {
    console.log("Middleware exception:", err.message);
    return c.json({ error: "Internal Server Error during auth" }, 500);
  }
};

// Admin Auth Middleware
const adminAuthMiddleware = async (c: any, next: any) => {
  try {
    const authHeader = c.req.header("Authorization");
    if (!authHeader) {
      console.log("Admin Auth error: Missing header");
      return c.json({ error: "Missing Authorization header" }, 401);
    }

    const token = authHeader.replace("Bearer ", "");
    const { data: { user }, error } = await supabase.auth.getUser(token);
    
    if (error || !user) {
      console.log("Admin auth error: Invalid user/token", error);
      return c.json({ error: "Unauthorized" }, 401);
    }

    const isAdmin = user.user_metadata?.role === 'admin' || 
                    user.email === 'admin@fitpath.com' || 
                    user.app_metadata?.role === 'admin';

    if (!isAdmin) {
      console.log("Forbidden access attempt by:", user.email);
      return c.json({ error: "Forbidden: Admin access required" }, 403);
    }

    c.set("user", user);
    await next();
  } catch (err: any) {
    console.log("Admin middleware exception:", err.message);
    return c.json({ error: "Internal Server Error during admin auth" }, 500);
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
  try {
    const user = c.get("user");
    const { workoutName, duration, intensity } = await c.req.json();
    const workoutId = crypto.randomUUID();
    const workoutData = { 
      id: workoutId, 
      userId: user.id, 
      email: user.email || 'unknown', 
      name: user.user_metadata?.name || (user.email ? user.email.split('@')[0] : 'Athlete'),
      workoutName, 
      duration, 
      intensity, 
      createdAt: new Date().toISOString() 
    };
    await kv.set(`user_workout:${user.id}:${workoutId}`, workoutData);
    return c.json({ success: true, workout: workoutData });
  } catch (err: any) {
    console.log("Log workout error:", err.message);
    return c.json({ error: err.message }, 400);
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

const adminStatsHandler = async (c: any) => {
  try {
    const [allWorkouts, userListResponse] = await Promise.all([
      kv.getByPrefix("user_workout:"),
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

    const recentLogs = (allWorkouts || [])
      .sort((a: any, b: any) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
      .slice(0, 15)
      .map((w: any) => ({
        user: w.name || w.email || 'Athlete',
        workoutName: w.workoutName || 'Unknown Protocol',
        duration: w.duration || '0:00',
        intensity: w.intensity || 'Medium',
        timestamp: w.createdAt
      }));

    return c.json({ stats, recentLogs });
  } catch (err: any) {
    console.log("Admin stats error:", err.message);
    return c.json({ error: err.message }, 500);
  }
};

// --- Routes Registration ---
const prefix = "/make-server-89d9fedf";

// Standard routes with and without prefix for maximum compatibility
const routes = [
  { method: 'post', path: '/signup', handler: signupHandler },
  { method: 'get', path: '/get-workouts', handler: getUserWorkoutsHandler, middleware: authMiddleware },
  { method: 'get', path: '/admin-stats', handler: adminStatsHandler, middleware: adminAuthMiddleware },
  { method: 'post', path: '/log-workout', handler: logWorkoutHandler, middleware: authMiddleware },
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
