/**
 * Событие для обработки в цикле событий.
 * @interface IEvent
 */
export interface IEvent{
  /** Выполняет обработку события */
  handle(): void;
  getId(): string;
}