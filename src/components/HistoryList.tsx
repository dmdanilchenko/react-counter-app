import React from "react";
import styles from "../App.module.css";

interface HistoryListProps {
    history: string[];
}

const HistoryList: React.FC<HistoryListProps> = ({history}) => {
    if (history.length === 0) return <p className="empty">No actions yet</p>;

    return (
        <div className={styles.historyContainer}>
            <h3 className={styles.historyTitle}>History</h3>
            {history.length === 0 ? (
                <p className={styles.empty}>No actions yet</p>
            ) : (
                <ul className={styles.historyList}>
                    {history.map((item, index) => (
                        <li key={index} className={styles.historyItem}>
                            {item}
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
};

export default HistoryList;