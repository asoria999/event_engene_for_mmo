import { IEventHandler } from "./event-handler";
import { IEventMessage } from "./event-message";

/**
 * Шина событий (паттерн Publisher-Subscriber).
 * @interface IEventBus
 */
export interface IEventBus {
  /**
   * Публикует событие.
   * @param {T} event - событие для публикации
   */
  publish<T extends IEventMessage>(event: T): Promise<void>;
  
  /**
   * Подписывает обработчик на тип событий.
   * @param {EventType} name - тип события
   * @param {IEventHandler<T>} handler - обработчик
   */
  subscribe<T extends IEventMessage>(
    name: string,
    handler: IEventHandler<T>
  ): void;

  unsubscribe<T extends IEventMessage>(name: string, handler: IEventHandler<T>): void;

}


/**
 * Базовая реализация шины событий.
 * Хранит обработчики в Map<EventType, IEventHandler[]>.
 * @abstract
 * @class InnerEventBus
 * @implements {IEventBus}
 */
export abstract class InnerEventBus implements IEventBus {
  private handlers: Map<string, IEventHandler[]> = new Map();
  
  /** @inheritdoc */
  async publish<T extends IEventMessage>(event: T): Promise<void> {
    const eventHandlers = this.handlers.get(event.name) || [];
    for (const handler of eventHandlers) {
      try {
        handler.handle(event); // Без await!
      } catch (err) {
      }
    }
  }
  
  /** @inheritdoc */
  subscribe<T extends IEventMessage>(
    name: string,
    handler: IEventHandler<T>
  ): void {
    if (!this.handlers.has(name)) {
      this.handlers.set(name, []);
    }
    this.handlers.get(name)!.push(handler);
  }
  unsubscribe<T extends IEventMessage>(name: string, handler: IEventHandler<T>): void {
    const handlers = this.handlers.get(name);
    if (handlers) {
      const index = handlers.indexOf(handler);
      if (index > -1) handlers.splice(index, 1);
    }
  }
}
