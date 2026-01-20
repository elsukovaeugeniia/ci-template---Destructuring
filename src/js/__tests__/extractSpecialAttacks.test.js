import { extractSpecialAttacks } from '../extractSpecialAttacks.js';

describe('extractSpecialAttacks', () => {
  test('извлекает id, name, description, icon для атак с полным набором данных', () => {
    const character = {
      special: [
        {
          id: 8,
          name: 'Двойной выстрел',
          icon: 'http://double-shot',
          description: 'Двойной выстрел наносит двойной урон'
        }
      ]
    };

    const result = extractSpecialAttacks(character);

    expect(result).toEqual([
      {
        id: 8,
        name: 'Двойной выстрел',
        description: 'Двойной выстрел наносит двойной урон',
        icon: 'http://double-shot'
      }
    ]);
  });

  test('подставляет "Описание недоступно" для атак без поля description', () => {
    const character = {
      special: [
        {
          id: 9,
          name: 'Нокаутирующий удар',
          icon: 'http://knockout'
        }
      ]
    };

    const result = extractSpecialAttacks(character);

    expect(result).toEqual([
      {
        id: 9,
        name: 'Нокаутирующий удар',
        description: 'Описание недоступно',
        icon: 'http://knockout'
      }
    ]);
  });

  test('обрабатывает массив из нескольких атак (с description и без)', () => {
    const character = {
      special: [
        {
          id: 8,
          name: 'Двойной выстрел',
          icon: 'http://double-shot',
          description: 'Двойной выстрел наносит двойной урон'
        },
        {
          id: 9,
          name: 'Нокаутирующий удар',
          icon: 'http://knockout'
        }
      ]
    };

    const result = extractSpecialAttacks(character);

    expect(result).toEqual([
      {
        id: 8,
        name: 'Двойной выстрел',
        description: 'Двойной выстрел наносит двойной урон',
        icon: 'http://double-shot'
      },
      {
        id: 9,
        name: 'Нокаутирующий удар',
        description: 'Описание недоступно',
        icon: 'http://knockout'
      }
    ]);
  });
});
