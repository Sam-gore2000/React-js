import React, { useState, useEffect } from "react";
import jsPDF from "jspdf";

import * as XLSX from "xlsx";

export default function PromodoroDashboard() {
  const [date, setDate] = useState("");
  const [taskName, setTaskName] = useState("");
  const [reports, setReports] = useState([]);

  const emptyTask = { name: "New Task", status: "default" };

  // Load from localStorage
  useEffect(() => {
    const saved = localStorage.getItem("promodoroReports");
    if (saved) setReports(JSON.parse(saved));
  }, []);

  // Save to localStorage
  useEffect(() => {
    localStorage.setItem("promodoroReports", JSON.stringify(reports));
  }, [reports]);

  // Add new date row
  const handleDateSelect = (selectedDate) => {
    setDate(selectedDate);
    const exists = reports.find((r) => r.date === selectedDate);

    if (!exists) {
      setReports([
        ...reports,
        { date: selectedDate, tasks: [{ ...emptyTask }] },
      ]);
    }a
  };

  // Add unlimited tasks
  const addTask = (reportIndex) => {
    const updated = [...reports];
    updated[reportIndex].tasks.push({ ...emptyTask, name: taskName });
    setReports(updated);
    setTaskName("");
  };

  // Update task status
  const updateStatus = (reportIndex, taskIndex, status) => {
    const updated = [...reports];
    updated[reportIndex].tasks[taskIndex].status = status;
    setReports(updated);
  };

  // Color logic
  const getColor = (status) => {
    if (status === "completed") return "#4ade80";
    if (status === "not_completed") return "#ef4444";
    return "#60a5fa";
  };

  // Export PDF
  const exportPDF = () => {
    const doc = new jsPDF();
    doc.text("Promodoro Monthly Report", 10, 10);

    let y = 20;
    reports.forEach((r) => {
      doc.text(`Date: ${r.date}`, 10, y);
      y += 6;
      r.tasks.forEach((t) => {
        doc.text(`- ${t.name}: ${t.status}`, 12, y);
        y += 6;
      });
      y += 4;
    });

    doc.save("promodoro-report.pdf");
  };

  // Export Excel
  const exportExcel = () => {
    const sheetData = [];

    reports.forEach((r) => {
      r.tasks.forEach((t) => {
        sheetData.push({ Date: r.date, Task: t.name, Status: t.status });
      });
    });

    const ws = XLSX.utils.json_to_sheet(sheetData);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Report");
    XLSX.writeFile(wb, "promodoro-report.xlsx");
  };

  // Pomodoro Timer
  const [seconds, setSeconds] = useState(1500);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    let timer;
    if (running && seconds > 0) {
      timer = setInterval(() => setSeconds((s) => s - 1), 1000);
    }
    return () => clearInterval(timer);
  }, [running, seconds]);

  const formatTime = (sec) =>
    `${String(Math.floor(sec / 60)).padStart(2, "0")}:${String(sec % 60).padStart(2, "0")}`;

  return (
    <div className="p-8 w-full mx-auto space-y-8">
      <h1 className="text-3xl font-bold text-center">✨ Promodoro Productivity Dashboard</h1>

      {/* Pomodoro Timer */}
      <div className="p-6 bg-white shadow rounded-2xl w-80 mx-auto text-center space-y-4">
        <h2 className="text-xl font-semibold">Pomodoro Timer</h2>
        <div className="text-5xl font-mono">{formatTime(seconds)}</div>
        <button
          onClick={() => setRunning(!running)}
          className="px-4 py-2 bg-blue-500 text-white rounded-xl"
        >
          {running ? "Pause" : "Start"}
        </button>
        <button
          onClick={() => setSeconds(1500)}
          className="ml-2 px-4 py-2 bg-gray-300 rounded-xl"
        >
          Reset
        </button>
      </div>

      <div className="bg-white p-6 rounded-2xl shadow space-y-4">
        <label className="font-semibold text-lg">Select Date</label>
        <input
          type="date"
          value={date}
          onChange={(e) => handleDateSelect(e.target.value)}
          className="p-2 border rounded"
        />
      </div>

      {/* Reports Table */}
      <div className="overflow-auto bg-white p-6 rounded-2xl shadow">
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-gray-100 text-left">
              <th className="p-2">Date</th>
              <th className="p-2">Tasks</th>
            </tr>
          </thead>
          <tbody>
            {reports.map((r, reportIndex) => (
              <tr key={r.date} className="border-t">
                <td className="p-2 font-semibold">{r.date}</td>
                <td className="p-2">
                  <div className="space-y-3">
                    {r.tasks.map((t, taskIndex) => (
                      <div
                        key={taskIndex}
                        className="p-3 rounded-xl text-white flex justify-between items-center"
                        style={{ background: getColor(t.status) }}
                      >
                        <span>{t.name}</span>

                        {t.status === "completed" ? (
                          <button
                            onClick={() => updateStatus(reportIndex, taskIndex, "not_completed")}
                            className="px-3 py-1 bg-black/20 rounded"
                          >
                            Mark Not Completed
                          </button>
                        ) : t.status === "not_completed" ? (
                          <button
                            onClick={() => updateStatus(reportIndex, taskIndex, "completed")}
                            className="px-3 py-1 bg-black/20 rounded"
                          >
                            Mark Completed
                          </button>
                        ) : (
                          <>
                            <button
                              onClick={() => updateStatus(reportIndex, taskIndex, "completed")}
                              className="px-3 py-1 bg-black/20 rounded"
                            >
                              Complete
                            </button>
                            <button
                              onClick={() => updateStatus(reportIndex, taskIndex, "not_completed")}
                              className="ml-2 px-3 py-1 bg-black/20 rounded"
                            >
                              Not Completed
                            </button>
                          </>
                        )}
                      </div>
                    ))}

                    {/* Add Task */}
                    <div className="flex gap-2 mt-2">
                      <input
                        value={taskName}
                        onChange={(e) => setTaskName(e.target.value)}
                        placeholder="Add task name"
                        className="border p-2 rounded w-60"
                      />
                      <button
                        onClick={() => addTask(reportIndex)}
                        className="px-4 py-2 bg-green-500 text-white rounded-xl"
                      >
                        + Add Task
                      </button>
                    </div>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Export Buttons */}
      <div className="flex gap-4 justify-center">
        <button onClick={exportPDF} className="px-4 py-2 bg-red-500 text-white rounded-xl">
          Export PDF
        </button>
        <button onClick={exportExcel} className="px-4 py-2 bg-green-500 text-white rounded-xl">
          Export Excel
        </button>
      </div>
    </div>
  );
}
