import { IEventMessage } from "./event-message";

/**
 * Обработчик событий шины.
 * @interface IEventHandler
 * @template T - тип сообщения
 */
export interface IEventHandler<T extends IEventMessage = IEventMessage> {
  /**
   * Обрабатывает событие.
   * @param {T} event - событие для обработки
   */
  handle(event: T): Promise<void>;
}