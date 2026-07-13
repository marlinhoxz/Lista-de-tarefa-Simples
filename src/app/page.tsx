"use client";

import { use, useEffect, useRef, useState } from "react";
import s from "./page.module.css";

export default function Page() {
  const [time, setTime] = useState<Date | null>(null);
  const [text, setText] = useState("");
  const [task, setTask] = useState<string[]>([]);
  const [erro, setErro] = useState("");
  const [editIndex, setEditIndex] = useState<number | null>(null);
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    setTime(new Date());

    const interval = setInterval(() => {
      setTime(new Date());
    }, 1000);

    return () => {
      clearInterval(interval);
    };
  }, []);

  const dateFormat = time?.toLocaleTimeString();

  function handleSubmit(e: React.SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    const newText = text.trim();
    const duplicado = task.some(
      (item, index) => item === newText && index !== editIndex,
    );

    if (newText === "") {
      setErro("Adicione um item para continar");
      return;
    }

    if (duplicado) {
      setErro("Item já esta na lista");
      return;
    }

    if (editIndex !== null) {
      setTask((prev) => prev.map((item,index) => index === editIndex ? newText : item))
      setEditIndex(null)
    } else {

      setTask((prev) => [...prev, newText]);
    }

    setText('')
    setErro('')
    inputRef.current?.focus()

  }

  function handleRemove(index: number) {
    setTask((prev) => prev.filter((_, i) => i !== index));
  }

  function handleEdit(index: number) {
    setText(task[index]);
    setEditIndex(index);
  }

  return (
    <section className={s.container}>
      <div className={s.divContainer}>
        <p>{dateFormat}</p>
      </div>

      <div className={s.inputContainer}>
        <form onSubmit={handleSubmit}>
          <label htmlFor="ipt">Adicione uma tarefa </label>
          <input
            type="text"
            id="ipt"
            ref={inputRef}
            value={text}
            required
            onChange={({ target }) => {setText(target.value)
              setErro('')
            }}
          />
          <button type="submit" className={s.btnRemove}>
            {editIndex !== null ? "Editar" : "Enivar"}
          </button>
          <div className={s.listaContainer}>
            <ul>
              {task.map((item, index) => (
                <li key={item} className={s.listContainer}>
                  {item}

                  <div>
                    <button
                      type="button"
                      onClick={() => handleRemove(index)}
                      className={s.btnRemove}
                    >
                      Remove
                    </button>
                    <button
                      type="button"
                      onClick={() => handleEdit(index)}
                      className={s.btnRemove}
                    >
                      Edit
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </form>
        <p className={s.erro}>{erro}</p>
      </div>
    </section>
  );
}
