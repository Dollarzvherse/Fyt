"use client";

export default function DeleteUserTest() {
  const handleDelete = async () => {
    const res = await fetch("/api/delete-user", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: "orluorluchimeziri@gmail.com" }), // change this
    });

    const data = await res.json();
    console.log(data);
  };

  return (
    <div className="flex items-center justify-center h-screen">
      <button
        onClick={handleDelete}
        className="p-3 bg-red-500 text-white rounded-md hover:bg-red-600"
      >
        Delete User
      </button>
    </div>
  );
}
