import styles from "../App.module.css";
import React from "react";

interface CounterProps {
    count: number;
    increment: () => void;
    decrement: () => void;
    reset: () => void;
}

const Counter: React.FC<CounterProps> = ({count, decrement, increment, reset}) => {
    return (
        <>
            <h1 className={styles.title}>Counter 🔢</h1>
            <p className={styles.value}>{count}</p>

            <div className={styles.buttons}>
                <button className={`${styles.button} ${styles.buttonDecrement}`} onClick={decrement}>-1</button>
                <button className={`${styles.button} ${styles.buttonReset}`} onClick={reset}>Reset</button>
                <button className={`${styles.button} ${styles.buttonIncrement}`} onClick={increment}>+1</button>
            </div>
        </>
    );
};

export default Counter;