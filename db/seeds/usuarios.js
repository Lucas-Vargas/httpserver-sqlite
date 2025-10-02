/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> } 
 */
exports.seed = async function(knex) {
  // Deletes ALL existing entries
  await knex('usuarios').del()
  await knex('usuarios').insert([
    {nome: "1", email: '1@1'},
    {nome:"2", email: '2@2'},
    {nome: "3", email: '3@3'}
  ]);
};
