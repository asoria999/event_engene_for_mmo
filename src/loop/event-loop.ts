import { IEvent } from "./event.interface";
import { IEventLoop } from "./event-loop.interface";
import { v4 } from "uuid";

/**
 * Реализация цикла событий.
 * @class EventLoop
 * @implements {IEventLoop}
 */
export class EventLoop implements IEventLoop {
  public readonly loopId: string;
  public tickId: string | undefined;
  private currentLoop: IEvent[] = [];
  private nextLoop: IEvent[] = [];
  private isRunning: boolean = false;
  private timeoutId?: NodeJS.Timeout;
  /**
   * @param {number} tickInterval - интервал между тиками в миллисекундах (по умолчанию 2000)
   */
  constructor(private tickInterval: number = 2000) {
    this.loopId = v4();
  }
  
  addToLoop(event: IEvent): void {
    this.nextLoop.push(event);
  }
  
  start(): void {
    if (this.isRunning) return;
    this.isRunning = true;
    this.tickHandle();
  }
  
  stop(): void {
    this.isRunning = false;
    if (this.timeoutId) {
      clearTimeout(this.timeoutId);
    }
  }
  
  private tickHandle(): void {
    if (!this.isRunning) return;
    this.tickId = v4();
    this.currentLoop = this.nextLoop;
    this.nextLoop = [];
    if (this.currentLoop.length > 0) {
      this.currentLoop.forEach(event => event.handle());
    }
    this.currentLoop = [];
    this.timeoutId = setTimeout(() => this.tickHandle(), this.tickInterval);
  }
}