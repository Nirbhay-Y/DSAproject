"use client";
import React, { useEffect, useState } from "react";
import ProgressTracker from "../components/page.js";

const QuestionList = () => {
  const [questions, setQuestions] = useState([]);
  const [filteredQuestions, setFilteredQuestions] = useState([]);
  const [tags, setTags] = useState([]);
  const [selectedTag, setSelectedTag] = useState("");
  const [selectedCompany, setSelectedCompany] = useState("");
  const [selectedDifficulty, setSelectedDifficulty] = useState("");
  const [companyList, setCompanyList] = useState([]);
  const [difficultyList, setDifficultyList] = useState([]);
  const [EasyAll, setEasyAll] = useState(0);
  const [MediumAll, setMediumAll] = useState(0);
  const [HardAll, setHardAll] = useState(0);
  const [Easy, setEasy] = useState(0);
  const [Medium, setMedium] = useState(0);
  const [Hard, setHard] = useState(0);
  const [solvedQuestions, setSolvedQuestions] = useState([]);
  const [userId, setUserId] = useState(null);

  // Search
  const [searchTerm, setSearchTerm] = useState("");


  const [progressFilter, setProgressFilter] = useState("all");

  // Pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const questionsPerPage = 20;

  useEffect(() => {
    const storedUserId = localStorage.getItem("userId");
    if (storedUserId) setUserId(storedUserId);
    fetchQuestions();
  }, []);

  useEffect(() => {
    if (userId) fetchUserSolvedQuestions();
  }, [userId]);

  const fetchQuestions = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/questions");
      const data = await res.json();
      setQuestions(data);
      setFilteredQuestions(data);

      setCompanyList(Array.from(new Set(data.flatMap((q) => q.companies || []))));
      setTags(Array.from(new Set(data.flatMap((q) => q.tags || []))));
      setDifficultyList(Array.from(new Set(data.map((q) => q.difficulty))));
    } catch (error) {
      console.error("Error fetching questions:", error);
    }
  };

  const fetchUserSolvedQuestions = async () => {
    try {
      const res = await fetch(`http://localhost:5000/api/users/${userId}`);
      const data = await res.json();
      setSolvedQuestions(data.solvedQuestion || []);
    } catch (error) {
      console.error("Error fetching user data:", error);
    }
  };

  const markAsSolved = async (questionId) => {
    try {
      const res = await fetch("http://localhost:5000/api/users/mark-solved", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId, questionId }),
      });

      if (res.ok) {
        const data = await res.json();
        setSolvedQuestions(data.solvedQuestions);
      } else {
        const data = await res.json();
        console.error("Failed to mark as solved:", data.message);
      }
    } catch (error) {
      console.error("Error marking question as solved:", error);
    }
  };

  const filterQuestions = () => {
    let filtered = questions;

    if (selectedCompany) {
      filtered = filtered.filter((q) => q.companies.includes(selectedCompany));
    }
    if (selectedDifficulty) {
      filtered = filtered.filter((q) => q.difficulty === selectedDifficulty);
    }
    if (selectedTag) {
      filtered = filtered.filter((q) => q.tags.includes(selectedTag));
    }
    if (searchTerm) {
      filtered = filtered.filter(
        (q) =>
          q.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
          q.companies.some((c) => c.toLowerCase().includes(searchTerm.toLowerCase())) ||
          q.tags.some((t) => t.toLowerCase().includes(searchTerm.toLowerCase()))
      );
    }

    // Progress filter
    if (progressFilter === "solved") {
      filtered = filtered.filter((q) => solvedQuestions.some((sq) => sq._id === q._id));
    }
    if (progressFilter === "unsolved") {
      filtered = filtered.filter((q) => !solvedQuestions.some((sq) => sq._id === q._id));
    }

 

    setFilteredQuestions(filtered);
    setCurrentPage(1); // reset to page 1 when filters change
  };

  useEffect(() => {
    filterQuestions();
  }, [selectedCompany, selectedDifficulty, selectedTag, searchTerm, questions, progressFilter, solvedQuestions]);

  useEffect(() => {
    setEasyAll(questions.filter((q) => q.difficulty === "Easy").length);
    setMediumAll(questions.filter((q) => q.difficulty === "Medium").length);
    setHardAll(questions.filter((q) => q.difficulty === "Hard").length);
  }, [questions]);

  useEffect(() => {
    setEasy(solvedQuestions.filter((q) => q.difficulty === "Easy").length);
    setMedium(solvedQuestions.filter((q) => q.difficulty === "Medium").length);
    setHard(solvedQuestions.filter((q) => q.difficulty === "Hard").length);
  }, [solvedQuestions]);

  const difficultyColors = {
    Easy: "bg-green-500/20 text-green-400 border border-green-500",
    Medium: "bg-yellow-500/20 text-yellow-400 border border-yellow-500",
    Hard: "bg-red-500/20 text-red-400 border border-red-500",
  };

  // Pagination logic
  const indexOfLastQuestion = currentPage * questionsPerPage;
  const indexOfFirstQuestion = indexOfLastQuestion - questionsPerPage;
  const currentQuestions = filteredQuestions.slice(indexOfFirstQuestion, indexOfLastQuestion);
  const totalPages = Math.ceil(filteredQuestions.length / questionsPerPage);

  return (
    <main className="flex flex-col items-center min-h-screen bg-gradient-to-b from-gray-900 via-black to-gray-900 text-white p-6 pt-32 overflow-visible">

      <div className="w-full max-w-3xl mb-8">
        <ProgressTracker
          total={EasyAll + MediumAll + HardAll}
          completed={Easy + Medium + Hard}
          easy={Easy}
          medium={Medium}
          hard={Hard}
        />
      </div>

      <div className="w-100 max-w-3xl mb-7">
        <input
          type="text"
          placeholder="🔍 Search by question, company, or tag..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full px-4 py-2 rounded-lg bg-gray-800 border border-gray-700 focus:ring-2 focus:ring-blue-500 shadow-md"
        />
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-4 mb-6 w-full max-w-3xl">
        <select
          value={selectedCompany}
          onChange={(e) => setSelectedCompany(e.target.value)}
          className="bg-gray-800 border border-gray-700 px-4 py-2 rounded-lg shadow-md focus:ring-2 focus:ring-blue-500 transition w-full sm:w-auto"
        >
          <option value="">All Companies</option>
          {companyList.map((company) => (
            <option key={company} value={company}>{company}</option>
          ))}
        </select>

        <select
          value={selectedDifficulty}
          onChange={(e) => setSelectedDifficulty(e.target.value)}
          className="bg-gray-800 border border-gray-700 px-4 py-2 rounded-lg shadow-md focus:ring-2 focus:ring-purple-500 transition w-full sm:w-auto"
        >
          <option value="">All Difficulties</option>
          {difficultyList.map((diff) => (
            <option key={diff} value={diff}>{diff}</option>
          ))}
        </select>

        <select
          value={selectedTag}
          onChange={(e) => setSelectedTag(e.target.value)}
          className="bg-gray-800 border border-gray-700 px-4 py-2 rounded-lg shadow-md focus:ring-2 focus:ring-green-500 transition w-full sm:w-auto"
        >
          <option value="">All Tags</option>
          {tags.map((tag) => (
            <option key={tag} value={tag}>{tag}</option>
          ))}
        </select>

        {/* Progress Filter */}
        <select
          value={progressFilter}
          onChange={(e) => setProgressFilter(e.target.value)}
          className="bg-gray-800 border border-gray-700 px-4 py-2 rounded-lg shadow-md focus:ring-2 focus:ring-pink-500 transition w-full sm:w-auto"
        >
          <option value="all">All</option>
          <option value="solved">Solved</option>
          <option value="unsolved">Unsolved</option>
        </select>

      </div>

      {/* Questions */}
      <ul className="w-full max-w-3xl space-y-4">
        {currentQuestions.map((q) => (
          <li
            key={q._id}
            className="bg-white/5 backdrop-blur-md border border-white/10 p-4 rounded-xl flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 hover:shadow-lg hover:shadow-blue-500/10 transition"
          >
            <div>
              <h3 className="text-lg font-semibold mb-1">{q.question}</h3>
              <div className="flex items-center gap-2 text-sm">
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${difficultyColors[q.difficulty]}`}>
                  {q.difficulty}
                </span>
                <a
                  href={q.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-400 hover:underline"
                >
                  Open Question →
                </a>
              </div>
              <div className="mt-3 flex flex-wrap gap-2">
                {q.tags && q.tags.map((tag) => (
                  <span
                    key={tag}
                    onClick={() => setSelectedTag(tag)}
                    className="px-2 py-1 bg-gray-700 text-gray-300 rounded-full text-xs cursor-pointer hover:bg-blue-600 transition"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            </div>

            {solvedQuestions.some((sq) => sq._id === q._id) ? (
              <span className="text-green-400 font-medium">✅ Solved</span>
            ) : (
              <button
                onClick={() => markAsSolved(q._id)}
                className="bg-gradient-to-r from-blue-500 to-purple-500 px-4 py-2 rounded-lg font-medium shadow-md hover:scale-105 transition"
              >
                Mark as Solved
              </button>
            )}
          </li>
        ))}
      </ul>

      {/* Pagination */}
      <div className="flex items-center justify-center gap-4 mt-8">
        <button
          onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
          disabled={currentPage === 1}
          className="px-4 py-2 bg-gray-700 rounded-lg disabled:opacity-50 hover:bg-gray-600 transition"
        >
          Previous
        </button>
        <span className="text-sm text-gray-400">
          Page {currentPage} of {totalPages}
        </span>
        <button
          onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
          disabled={currentPage === totalPages}
          className="px-4 py-2 bg-gray-700 rounded-lg disabled:opacity-50 hover:bg-gray-600 transition"
        >
          Next
        </button>
      </div>
    </main>
  );
};

export default QuestionList;
