import { v } from "convex/values";
import { mutation, query } from "./_generated/server";

export const saveExecution = mutation({
  args: {
    language: v.string(),
    code: v.string(),
    output: v.optional(v.string()),
    error: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    const identity = await ctx.auth.getUserIdentity();
    if (!identity) throw new Error("Not authenticated");

    const user = await ctx.db
      .query("users")
      .withIndex("by_user_id", (q) => q.eq("userId", identity.subject))
      .first();

    if (!user?.isPro && args.language !== "javascript") {
      throw new Error("Pro subscription required for non-JavaScript languages");
    }

    await ctx.db.insert("codeExecutions", {
      userId: identity.subject,
      language: args.language,
      code: args.code,
      output: args.output,
      error: args.error,
    });
  },
});

export const getUserExecutions = query({
  args: { userId: v.string() },
  handler: async (ctx, args) => {
    return await ctx.db
      .query("codeExecutions")
      .withIndex("by_user_id", (q) => q.eq("userId", args.userId))
      .order("desc")
      .collect();
  },
});
