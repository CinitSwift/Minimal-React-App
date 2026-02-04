import React, { useState, useRef, useEffect } from "react";
import Form from "./components/Form";
import Todo from "./components/Todo";
import "./App.css";

const SNOOZE_DURATION = 60000;

function App() {
	const [tasks, setTasks] = useState([]);
	const snoozeTimers = useRef(new Map());

	const [formInput, setFormInput] = useState("");

	useEffect(() => {
		return () => {
			snoozeTimers.current.forEach((timerId) => clearTimeout(timerId));
		};
	}, []);

	const handleChange = (e) => {
		setFormInput(e.target.value);
	};

	const handleSubmit = (e) => {
		e.preventDefault();
		if (formInput !== "") {
			const date = new Date().toLocaleDateString();
			const newTask = {
				id: crypto.randomUUID(),
				date: date,
				task: formInput,
				completed: false,
				snoozedUntil: null,
			};
			setTasks([...tasks, newTask]);
			setFormInput("");
		}
	};

	const handleComplete = (id) => {
		const newTasks = [...tasks];
		const index = newTasks.findIndex((task) => task.id === id);
		if (newTasks[index].completed === false) {
			newTasks[index].completed = true;
		} else {
			newTasks[index].completed = false;
		}
		setTasks(newTasks);
	};

	const handleRemove = (id) => {
		const newTasks = [...tasks];
		const index = newTasks.findIndex((task) => task.id === id);
		newTasks.splice(index, 1);
		setTasks(newTasks);
	};

	const handleRemoveAll = () => {
		setTasks([]);
	};

	const handleSnooze = (id) => {
		const snoozeTime = Date.now() + SNOOZE_DURATION;
		setTasks((prevTasks) =>
			prevTasks.map((task) =>
				task.id === id ? { ...task, snoozedUntil: snoozeTime } : task
			)
		);

		if (snoozeTimers.current.has(id)) {
			clearTimeout(snoozeTimers.current.get(id));
		}

		const timerId = setTimeout(() => {
			setTasks((prevTasks) =>
				prevTasks.map((task) =>
					task.id === id ? { ...task, snoozedUntil: null } : task
				)
			);
			snoozeTimers.current.delete(id);
		}, SNOOZE_DURATION);

		snoozeTimers.current.set(id, timerId);
	};

	const visibleTasks = tasks.filter(
		(task) => !task.snoozedUntil || task.snoozedUntil <= Date.now()
	);

	return (
		<div className="App">
			<Form
				formInput={formInput}
				handleChange={handleChange}
				handleSubmit={handleSubmit}
			/>
			<Todo
				tasks={visibleTasks}
				handleComplete={handleComplete}
				handleRemove={handleRemove}
				handleRemoveAll={handleRemoveAll}
				handleSnooze={handleSnooze}
			/>
		</div>
	);
}

export default App;
