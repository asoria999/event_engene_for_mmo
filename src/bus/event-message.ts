/**
 * Сообщение-событие для шины событий.
 * @interface IEventMessage
 */
export interface IEventMessage {
  /** Данные события */
  payload: object;
  /** Тип события */
  name: string;
  /** Время создания события */
  timestamp: Date;
}