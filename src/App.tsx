import {useState} from "react";
import Counter from "./components/Counter";
import HistoryList from "./components/HistoryList.tsx";
import styles from "./App.module.css";

export default function App() {
    const [count, setCount] = useState(0);
    const [history, setHistory] = useState<string[]>([]);

    const increment = () => {
        setCount((prev) => prev + 1);
        setHistory((prev) => [`+1 → ${count + 1}`, ...prev]);
    };

    const decrement = () => {
        setCount((prev) => prev - 1);
        setHistory((prev) => [`-1 → ${count - 1}`, ...prev]);
    };

    const reset = () => {
        setCount(0);
        setHistory((prev) => [`Reset → 0`, ...prev]);
    };
    return (
        <div className={styles.container}>
            <Counter increment={increment} decrement={decrement} reset={reset} count={count}/>
            <HistoryList history={history}/>
        </div>
    );
}