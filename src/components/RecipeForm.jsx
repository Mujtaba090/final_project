import { useState } from 'react';
import { supabase } from '../lib/supabase';


export default function RecipeForm({ user }) {
  const [ingredients, setIngredients] = useState('');
  const [result, setResult] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const generateRecipe = async () => {
    if (!ingredients.trim()) {
      setError('Please enter some ingredients.');
      return;
    }

    setError('');
    setLoading(true);
    setResult('');

    try {
      const res = await fetch(import.meta.env.VITE_RECIPE_API, {
        method: 'POST',
        body: JSON.stringify({ ingredients }),
        headers: { 'Content-Type': 'application/json' },
      });

      if (!res.ok) {
        throw new Error('Failed to generate recipe');
      }

      const data = await res.json();
      setResult(data.text);

      const { error: insertError } = await supabase.from('recipes').insert({
        user_id: user.id,
        ingredients,
        result: data.text,
      });

      if (insertError) {
        console.error('Error saving recipe:', insertError.message);
        setError('Failed to save recipe. Please try again.');
      }

    } catch (err) {
      console.error('Generation error:', err.message);
      setError('Something went wrong while generating the recipe.');
    }

    setLoading(false);
  };

  return (
    <div className="recipe-container">
      <h2 className="recipe-title">Generate a Recipe</h2>

      <textarea
        value={ingredients}
        onChange={(e) => setIngredients(e.target.value)}
        placeholder="e.g., tomatoes, pasta, basil..."
        className="recipe-textarea"
      />

      {error && <p className="recipe-error">{error}</p>}

      <button
        onClick={generateRecipe}
        disabled={loading}
        className="recipe-button"
      >
        {loading ? 'Generating...' : 'Generate Recipe'}
      </button>

      {result && (
        <div className="recipe-result">
          <h4 className="recipe-result-title">Generated Recipe:</h4>
          <pre>{result}</pre>
        </div>
      )}
    </div>
  );
}
