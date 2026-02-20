import { IEvent } from "./event.interface";

/**
 * Цикл событий с очередями current/next.
 * Обрабатывает события синхронно с фиксированным интервалом.
 * @interface IEventLoop
 */
export interface IEventLoop {
  /** Добавляет событие в очередь next */
  addToLoop(event: IEvent): void;
  /** Запускает цикл */
  start(): void;
  /** Останавливает цикл */
  stop(): void;
}