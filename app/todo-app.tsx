"use client";

import { FormEvent, useMemo, useState } from "react";

type Todo = {
  id: string;
  title: string;
  completed: boolean;
  createdAt: number;
};

type Filter = "all" | "active" | "completed";

const filterLabels: Record<Filter, string> = {
  all: "すべて",
  active: "未完了",
  completed: "完了",
};

export default function TodoApp() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [input, setInput] = useState("");
  const [filter, setFilter] = useState<Filter>("all");

  const remainingCount = todos.filter((todo) => !todo.completed).length;
  const completedCount = todos.length - remainingCount;

  const filteredTodos = useMemo(() => {
    return todos.filter((todo) => {
      if (filter === "active") return !todo.completed;
      if (filter === "completed") return todo.completed;
      return true;
    });
  }, [filter, todos]);

  function addTodo(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const title = input.trim();
    if (!title) return;

    setTodos((currentTodos) => [
      {
        id: crypto.randomUUID(),
        title,
        completed: false,
        createdAt: Date.now(),
      },
      ...currentTodos,
    ]);
    setInput("");
    setFilter("all");
  }

  function toggleTodo(id: string) {
    setTodos((currentTodos) =>
      currentTodos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo,
      ),
    );
  }

  function deleteTodo(id: string) {
    setTodos((currentTodos) => currentTodos.filter((todo) => todo.id !== id));
  }

  function clearCompleted() {
    setTodos((currentTodos) => currentTodos.filter((todo) => !todo.completed));
  }

  return (
    <main className="min-h-screen bg-stone-100 px-5 py-8 text-zinc-950 sm:px-8">
      <section className="mx-auto flex w-full max-w-3xl flex-col gap-8">
        <header className="flex flex-col gap-4 pt-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-medium text-teal-700">今日のタスク</p>
            <h1 className="mt-2 text-4xl font-semibold tracking-normal sm:text-5xl">
              ToDoリスト
            </h1>
          </div>
          <div className="grid grid-cols-2 gap-3 sm:min-w-56">
            <div className="rounded-lg border border-zinc-200 bg-white px-4 py-3 shadow-sm">
              <p className="text-sm text-zinc-500">未完了</p>
              <p className="mt-1 text-2xl font-semibold">{remainingCount}</p>
            </div>
            <div className="rounded-lg border border-zinc-200 bg-white px-4 py-3 shadow-sm">
              <p className="text-sm text-zinc-500">完了</p>
              <p className="mt-1 text-2xl font-semibold">{completedCount}</p>
            </div>
          </div>
        </header>

        <form
          onSubmit={addTodo}
          className="flex flex-col gap-3 rounded-lg border border-zinc-200 bg-white p-3 shadow-sm sm:flex-row"
        >
          <input
            value={input}
            onChange={(event) => setInput(event.target.value)}
            className="min-h-12 flex-1 rounded-md border border-zinc-200 bg-zinc-50 px-4 text-base outline-none transition focus:border-teal-600 focus:bg-white focus:ring-4 focus:ring-teal-600/10"
            placeholder="タスクを入力"
            aria-label="新しいタスク"
          />
          <button
            type="submit"
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-md bg-teal-700 px-5 text-base font-semibold text-white transition hover:bg-teal-800 focus:outline-none focus:ring-4 focus:ring-teal-700/20"
          >
            <span aria-hidden="true">+</span>
            追加
          </button>
        </form>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="grid grid-cols-3 rounded-lg border border-zinc-200 bg-white p-1 shadow-sm">
            {(Object.keys(filterLabels) as Filter[]).map((filterName) => (
              <button
                key={filterName}
                type="button"
                onClick={() => setFilter(filterName)}
                className={`min-h-10 rounded-md px-4 text-sm font-medium transition ${
                  filter === filterName
                    ? "bg-zinc-950 text-white"
                    : "text-zinc-600 hover:bg-zinc-100 hover:text-zinc-950"
                }`}
              >
                {filterLabels[filterName]}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={clearCompleted}
            disabled={completedCount === 0}
            className="inline-flex min-h-10 items-center justify-center gap-2 rounded-md border border-zinc-300 bg-white px-4 text-sm font-medium text-zinc-700 shadow-sm transition hover:border-zinc-400 hover:text-zinc-950 disabled:cursor-not-allowed disabled:opacity-45"
          >
            <span aria-hidden="true">✓</span>
            完了を削除
          </button>
        </div>

        <ul className="flex flex-col gap-3">
          {filteredTodos.map((todo) => (
            <li
              key={todo.id}
              className="flex items-center gap-3 rounded-lg border border-zinc-200 bg-white p-3 shadow-sm"
            >
              <button
                type="button"
                onClick={() => toggleTodo(todo.id)}
                className={`flex size-7 shrink-0 items-center justify-center rounded-full border text-sm transition ${
                  todo.completed
                    ? "border-teal-700 bg-teal-700 text-white"
                    : "border-zinc-300 bg-white text-transparent hover:border-teal-700"
                }`}
                aria-label={todo.completed ? "未完了に戻す" : "完了にする"}
              >
                ✓
              </button>
              <span
                className={`min-w-0 flex-1 break-words text-base ${
                  todo.completed ? "text-zinc-400 line-through" : "text-zinc-900"
                }`}
              >
                {todo.title}
              </span>
              <button
                type="button"
                onClick={() => deleteTodo(todo.id)}
                className="flex size-9 shrink-0 items-center justify-center rounded-md text-xl leading-none text-zinc-400 transition hover:bg-rose-50 hover:text-rose-700"
                aria-label="タスクを削除"
              >
                ×
              </button>
            </li>
          ))}
        </ul>

        {todos.length === 0 && (
          <div className="rounded-lg border border-dashed border-zinc-300 bg-white/70 px-6 py-12 text-center text-zinc-500">
            まだタスクはありません
          </div>
        )}

        {todos.length > 0 && filteredTodos.length === 0 && (
          <div className="rounded-lg border border-dashed border-zinc-300 bg-white/70 px-6 py-12 text-center text-zinc-500">
            この条件のタスクはありません
          </div>
        )}
      </section>
    </main>
  );
}
