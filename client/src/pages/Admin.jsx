import { useEffect, useState } from "react";
import { auth, db } from "../firebase";
import { onAuthStateChanged } from "firebase/auth";
import {
  collection,
  doc,
  getDoc,
  getDocs,
  updateDoc,
} from "firebase/firestore";
import { Navigate } from "react-router-dom";

function Admin() {
  const [loading, setLoading] = useState(true);
  const [authorized, setAuthorized] = useState(false);
  const [users, setUsers] = useState([]);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (!user) {
        setLoading(false);
        return;
      }

      try {
        const adminRef = doc(db, "users", user.uid);
        const adminSnap = await getDoc(adminRef);

        if (
          adminSnap.exists() &&
          adminSnap.data().role === "admin"
        ) {
          setAuthorized(true);

          const querySnapshot = await getDocs(collection(db, "users"));

          const allUsers = [];

          querySnapshot.forEach((docItem) => {
            allUsers.push({
              id: docItem.id,
              ...docItem.data(),
            });
          });

          setUsers(allUsers);
        }
      } catch (err) {
        console.error(err);
      }

      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const changePlan = async (userId, plan) => {
    try {
      await updateDoc(doc(db, "users", userId), {
        plan,
      });

      setUsers((prev) =>
        prev.map((user) =>
          user.id === userId
            ? { ...user, plan }
            : user
        )
      );

      alert(`User is now on the ${plan.toUpperCase()} plan.`);
    } catch (err) {
      console.error(err);
      alert("Failed to update user.");
    }
  };

  if (loading) {
    return <h2>Loading...</h2>;
  }

  if (!authorized) {
    return <Navigate to="/" replace />;
  }

  return (
    <div style={{ padding: "40px" }}>
      <h1>Admin Dashboard</h1>

      <table
        border="1"
        cellPadding="10"
        style={{
          borderCollapse: "collapse",
          marginTop: "20px",
          width: "100%",
        }}
      >
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Plan</th>
            <th>Role</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {users.map((user) => (
            <tr key={user.id}>
              <td>{user.name}</td>
              <td>{user.email}</td>
              <td>{user.plan}</td>
              <td>{user.role}</td>

              <td>
                {user.role === "admin" ? (
                  <span>—</span>
                ) : user.plan === "pro" ? (
                  <button
                    onClick={() =>
                      changePlan(user.id, "free")
                    }
                  >
                    Downgrade
                  </button>
                ) : (
                  <button
                    onClick={() =>
                      changePlan(user.id, "pro")
                    }
                  >
                    Upgrade
                  </button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Admin;