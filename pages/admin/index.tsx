//pages/admin/index.tsx


import { useEffect, useState } from "react";
import { supabase } from "../../lib/supabaseClient"; // Path to your Supabase client
import { Button } from "../../components/ui/button";
import Link from "next/link";

export default function AdminDashboard() {
  const [users, setUsers] = useState<any[]>([]);

  useEffect(() => {
    const fetchUsersAndPayments = async () => {
      try {
        // 1️⃣ Fetch all users
        const { data: usersData, error: usersError } = await supabase
          .from("users")
          .select("*");

        if (usersError) {
          console.error("Error fetching users:", usersError);
          return;
        }

        // 2️⃣ For each user, fetch their payments
        const updatedUsers = await Promise.all(
          usersData.map(async (user) => {
            const { data: paymentsData, error: paymentsError } = await supabase
              .from("payments")
              .select("*")
              .eq("uid", user.id)
              .order("timestamp", { ascending: false });

            if (paymentsError) {
              console.error("Error fetching payments for user:", user.id, paymentsError);
            }

            return {
              ...user,
              payments: paymentsData || [],
            };
          })
        );

        setUsers(updatedUsers);
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };

    fetchUsersAndPayments();
  }, []);

  return (
    <div className="p-6">
      <h1 className="text-4xl font-bold mb-4 text-center text-primary">Admin Dashboard</h1>

      <Button className="mb-4">Add New User</Button>

      <div className="overflow-x-auto bg-white p-4 rounded-md shadow-lg">
        <table className="min-w-full table-fixed border-collapse">
          <thead className="bg-blue-600 text-white">
            <tr>
              <th className="px-6 py-3 text-left border border-gray-400">User ID</th>
              <th className="px-6 py-3 text-left border border-gray-400">Credits</th>
              <th className="px-6 py-3 text-left border border-gray-400">Subscription Status</th>
              <th className="px-6 py-3 text-left border border-gray-400">Last Payment Date</th>
              <th className="px-6 py-3 text-left border border-gray-400">Amount Paid</th>
              <th className="px-6 py-3 text-left border border-gray-400">Action</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user, index) => (
              <tr key={user.uid} className={`border-t ${index % 2 === 0 ? "bg-gray-100" : "bg-white"}`}>
                <td className="px-6 py-4 border border-gray-400">{user.uid}</td>
                <td className="px-6 py-4 border border-gray-400">{user.credits}</td>
                <td className="px-6 py-4 border border-gray-400">{user.subscriptionStatus || "N/A"}</td>
                <td className="px-6 py-4 border border-gray-400">
                  {user.payments.length > 0
                    ? new Date(user.payments[0].timestamp).toLocaleDateString()
                    : "No payments"}
                </td>
                <td className="px-6 py-4 border border-gray-400">
                  {user.payments.length > 0
                    ? `$${user.payments[0].amount}`
                    : "N/A"}
                </td>
                <td className="px-6 py-4 border border-gray-400">
                  <Link href={`/admin/user/${user.uid}`} className="text-blue-500 hover:underline">
                    View Details
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
