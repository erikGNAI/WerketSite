import type { Express } from "express";
import { createServer, type Server } from "http";

export async function registerRoutes(app: Express): Promise<Server> {
  // Note: Backend API routes removed for static deployment
  // Contact form now uses Web3Forms service directly from the client
  
  const httpServer = createServer(app);
  return httpServer;
}
