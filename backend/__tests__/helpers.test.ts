import { describe, it, expect, vi, beforeEach } from "vitest";
import { Request, Response, NextFunction } from "express";

// Mock @okta/jwt-verifier before importing helpers
vi.mock("@okta/jwt-verifier", () => {
  return {
    default: vi.fn().mockImplementation(() => ({
      verifyAccessToken: vi.fn(),
    })),
  };
});

// Mock aws-exports
vi.mock("../../src/aws-exports", () => ({
  default: {
    Auth: {
      Cognito: {
        userPoolId: "us-east-1_mock",
      },
    },
  },
}));

describe("Auth Helpers", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  describe("ensureAuthenticated", () => {
    it("calls next() when request is authenticated", async () => {
      const { ensureAuthenticated } = await import("../helpers");

      const req = {
        isAuthenticated: () => true,
        user: { id: "user1" },
      } as unknown as Request;
      const res = {
        status: vi.fn().mockReturnThis(),
        send: vi.fn(),
      } as unknown as Response;
      const next = vi.fn() as NextFunction;

      ensureAuthenticated(req, res, next);

      expect(next).toHaveBeenCalled();
      expect(res.status).not.toHaveBeenCalled();
    });

    it("returns 401 when request is not authenticated", async () => {
      const { ensureAuthenticated } = await import("../helpers");

      const req = {
        isAuthenticated: () => false,
        user: undefined,
      } as unknown as Request;
      const res = {
        status: vi.fn().mockReturnThis(),
        send: vi.fn(),
      } as unknown as Response;
      const next = vi.fn() as NextFunction;

      ensureAuthenticated(req, res, next);

      expect(next).not.toHaveBeenCalled();
      expect(res.status).toHaveBeenCalledWith(401);
      expect(res.send).toHaveBeenCalledWith({ error: "Unauthorized" });
    });

    it("maps sub to id on req.user when sub is present", async () => {
      const { ensureAuthenticated } = await import("../helpers");

      const user: Record<string, string> = { sub: "okta-sub-123" };
      const req = {
        isAuthenticated: () => true,
        user,
      } as unknown as Request;
      const res = {
        status: vi.fn().mockReturnThis(),
        send: vi.fn(),
      } as unknown as Response;
      const next = vi.fn() as NextFunction;

      ensureAuthenticated(req, res, next);

      expect(next).toHaveBeenCalled();
      expect(user.id).toBe("okta-sub-123");
    });
  });

  describe("verifyOktaToken", () => {
    it("returns 401 when no authorization header is present", async () => {
      const { verifyOktaToken } = await import("../helpers");

      const req = {
        headers: {},
      } as unknown as Request;
      const res = {
        status: vi.fn().mockReturnThis(),
        send: vi.fn(),
      } as unknown as Response;
      const next = vi.fn() as NextFunction;

      verifyOktaToken(req, res, next);

      expect(res.status).toHaveBeenCalledWith(401);
      expect(res.send).toHaveBeenCalledWith({ error: "Unauthorized" });
      expect(next).not.toHaveBeenCalled();
    });
  });
});
