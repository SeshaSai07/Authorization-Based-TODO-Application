const supabase = require('../config/supabase.js');

exports.createTodo = async (req, res) => {
  const { title } = req.body;

  const { error } = await supabase.from('todos').insert([
    { title, userId: req.user.userId }
  ]);

  if (error) return res.status(500).json({ error: error.message });

  res.status(201).json({ message: 'Todo created' });
};

exports.getTodos = async (req, res) => {
  const { data } = await supabase
    .from('todos')
    .select('*')
    .eq('userId', req.user.userId);

  res.json(data);
};

exports.updateTodo = async (req, res) => {
  const { id } = req.params;

  const { data } = await supabase
    .from('todos')
    .select('*')
    .eq('id', id)
    .single();

  if (!data || data.userId !== req.user.userId)
    return res.status(403).json({ error: 'Unauthorized' });

  await supabase
    .from('todos')
    .update(req.body)
    .eq('id', id);

  res.json({ message: 'Todo updated' });
};

exports.deleteTodo = async (req, res) => {
  const { id } = req.params;

  const { data } = await supabase
    .from('todos')
    .select('*')
    .eq('id', id)
    .single();

  if (!data || data.userId !== req.user.userId)
    return res.status(403).json({ error: 'Unauthorized' });

  await supabase.from('todos').delete().eq('id', id);

  res.json({ message: 'Todo deleted' });
};
