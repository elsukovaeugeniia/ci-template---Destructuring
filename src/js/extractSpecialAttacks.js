/**
 * @param {Object} character
 * @returns {Array}
 */
export function extractSpecialAttacks(character) {
  if (!character.special || !Array.isArray(character.special)) {
    throw new Error('Поле special должно быть массивом');
  }

  return character.special.map((attack) => {
    const { id, name, icon, description = 'Описание недоступно' } = attack;
    return { id, name, description, icon };
  });
}
