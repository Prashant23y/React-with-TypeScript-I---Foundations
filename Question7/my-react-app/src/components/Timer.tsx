import { useEffect, useRef, useState } from "react";

function Timer() {
    const [seconds, setSeconds] = useState<number>(0);
    const [isRunning, setIsRunning] = useState<boolean>(false);
    const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

    useEffect(() => {
        if (isRunning && intervalRef.current === null) {
            intervalRef.current = window.setInterval(() => {
                setSeconds(prev => prev + 1);
            }, 1000);
        }
        if (!isRunning && intervalRef.current !== null) {
            clearInterval(intervalRef.current);
            intervalRef.current = null;
        }
        return () => {
            if (intervalRef.current !== null) {
                clearInterval(intervalRef.current);
                intervalRef.current = null;
            }
        };
    }, [isRunning]);

    function handleStart() {
        if (!isRunning) setIsRunning(true);
    }

    function handleStop() {
        if (isRunning) setIsRunning(false);
    }

    function handleReset() {
        setIsRunning(false);
        setSeconds(0);
    }

    return (
        <div style={{ maxWidth: 320, padding: 20 }}>
            <h2>Timer</h2>
            <div style={{ fontSize: 36, marginBottom: 16 }}>{seconds}s</div>
            <div style={{ display: "flex", gap: 8 }}>
                <button onClick={handleStart}>Start</button>
                <button onClick={handleStop}>Stop</button>
                <button onClick={handleReset}>Reset</button>
            </div>
        </div>
    );
}

export default Timer;
