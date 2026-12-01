db.createUser({
  user: 'the_username',
  pwd: 'the_password',
  roles: [
    {
      role: 'dbOwner',
      db: 'the_database',
    },
  ],
});

db.createCollection('todos');

db.todos.insertMany([
  { text: 'Write code', done: true },
  { text: 'Learn about containers', done: false },
]);
