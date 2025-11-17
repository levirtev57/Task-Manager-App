import React, { useRef, useState, useEffect } from "react";
import axios from "axios";
import { FoodForm } from "../components/FoodForm";
import { FoodTable } from "../components/FoodTable";

export const Homepage = () => {
  const [formData, setFormData] = useState({
    username: "",
    foodName: "",
    quantity: "",
    price: "",
    location: "",
    date: "",
    image: null, // added for file upload support
    id: null,
  });

  const [entries, setEntries] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [username, setUsername] = useState("");
  const formRef = useRef(null);

  const limit = 5;
  const token = localStorage.getItem("token");

  // ==============================
  // Load user and premium status
  // ==============================
  useEffect(() => {
    const userData = JSON.parse(localStorage.getItem("user"));
    if (userData?.userName) {
      const name = userData.userName;
      setUsername(name);
      const unlocked =
        localStorage.getItem(`premiumUnlocked_${name}`) === "true";
      setIsUnlocked(unlocked);
    }
  }, []);

  // ==============================
  // Fetch all expenses (paginated)
  // ==============================
  const fetchExpenses = async (pageNumber = 1) => {
    try {
      const response = await axios.get(
        "http://localhost:5000/api/expense/allexpenses",
        {
          params: { pageNumber, limit },
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      setEntries(response.data.expenses || []);
      setPage(response.data.page);
      setTotalPages(response.data.totalPages);
    } catch (error) {
      console.error("Error fetching expenses:", error);
    }
  };

  useEffect(() => {
    fetchExpenses(page);
  }, [page]);

  // ==============================
  // Edit handler (onEdit function in Homepage.jsx)
  // ==============================
  const onEdit = (expense) => {
    if (!isUnlocked) {
      alert("🔒 Please unlock premium mode first to edit!");
      return;
    }

    // 👇 FIX: Format the ISO date string to yyyy-MM-dd
    const formattedDate = expense.date
      ? new Date(expense.date).toISOString().split("T")[0]
      : "";

    setFormData({
      username: expense.username,
      foodName: expense.foodName,
      quantity: expense.quantity,
      price: expense.price,
      location: expense.location,
      date: formattedDate, // <--- Use the formatted date here
      id: expense._id,
    });

    formRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  // ==============================
  // Delete handler
  // ==============================
  const onDelete = async (id) => {
    if (!isUnlocked) {
      alert("🔒 Please unlock premium mode first to delete!");
      return;
    }

    if (!window.confirm("Are you sure you want to delete this expense?"))
      return;

    try {
      await axios.delete(`http://localhost:5000/api/expense/delete/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      alert("Expense deleted successfully!");
      fetchExpenses(page);
      console.log("Deleting expense with ID:", id);
    } catch (error) {
      console.error("Delete error:", error);
      alert("Failed to delete expense.");
    }
  };

  // ==============================
  // Input/File Change handler
  // ==============================
  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (files) {
      setFormData((prev) => ({ ...prev, [name]: files[0] }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
  };

  // ==============================
  // Unified Submit handler
  // ==============================
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const form = new FormData();
      for (const key in formData) {
        if (formData[key] !== null) {
          form.append(key, formData[key]);
        }
      }

      if (formData.id) {
        await axios.put(
          `http://localhost:5000/api/expense/update/${formData.id}`,
          form,
          {
            headers: {
              Authorization: `Bearer ${token}`,
              "Content-Type": "multipart/form-data",
            },
          }
        );
        alert("Expense updated successfully!");
      } else {
        await axios.post("http://localhost:5000/api/expense/expcreate", form, {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "multipart/form-data",
          },
        });
        alert("Expense added successfully!");
      }

      // Reset form after submit
      setFormData({
        username: "",
        foodName: "",
        quantity: "",
        price: "",
        location: "",
        date: "",
        image: null,
        id: null,
      });
      fetchExpenses(1);
    } catch (error) {
      console.error("Error submitting form:", error);
      alert(error.response?.data?.message || "Failed to submit expense.");
    }
  };

  // ==============================
  // Render
  // ==============================
  return (
    <div style={{ padding: "2rem" }}>
      <h2 className="text-center mb-4 fw-bold">Home Expense Tracker</h2>

      <div className="text-center mb-3">
        {isUnlocked ? (
          <span
            className="badge p-3 fs-6"
            style={{ backgroundColor: "#05d30fba", color: "black" }}
          >
            Premium Mode Unlocked ✅
          </span>
        ) : (
          <span
            className="badge p-3 fs-6"
            style={{ backgroundColor: "#dd13aece", color: "black" }}
          >
            Premium Locked 🔒
          </span>
        )}
      </div>

      <div ref={formRef}>
        <FoodForm
          formData={formData}
          handleChange={handleChange}
          handleSubmit={handleSubmit}
          handleClear={() =>
            setFormData({
              username: "",
              foodName: "",
              quantity: "",
              price: "",
              location: "",
              date: "",
              image: null,
              id: null,
            })
          }
        />
      </div>
      <span>
        <FoodTable
          entries={entries}
          page={page}
          totalPages={totalPages}
          setPage={setPage}
          onEdit={onEdit}
          onDelete={onDelete}
          isUnlocked={isUnlocked}
        />
      </span>
    </div>
  );
};
