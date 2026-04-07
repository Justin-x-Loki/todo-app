import { supabase } from './supabase';

// Fetch all todos for the logged-in user
export const fetchTodos = async () => {
  const { data, error } = await supabase
    .from('todos')
    .select('*')
    .order('created_at', { ascending: false });

  return { data, error };
};

// Add a new todo
export const addTodo = async (title) => {
  const { data, error } = await supabase
    .from('todos')
    .insert([{ title, is_completed: false }])
    .select()
    .single();

  return { data, error };
};

// Toggle todo completion status
export const toggleTodo = async (id, is_completed) => {
  const { data, error } = await supabase
    .from('todos')
    .update({ is_completed })
    .eq('id', id)
    .select()
    .single();

  return { data, error };
};

// Delete a todo
export const deleteTodo = async (id) => {
  const { error } = await supabase
    .from('todos')
    .delete()
    .eq('id', id);

  return { error };
};
