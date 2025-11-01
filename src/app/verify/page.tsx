// "use client";

// import { useEffect, useState } from "react";
// import { useSession } from "next-auth/react";
// import { motion, AnimatePresence } from "framer-motion";
// import { useRouter } from "next/navigation";
// import { CheckCircle } from "lucide-react";

// export default function VerifyPage() {
//   const { data: session, status } = useSession();
//   const [showPopup, setShowPopup] = useState(false);
//   const router = useRouter();

//   useEffect(() => {
//     if (status === "authenticated") {
//       setShowPopup(true);
//     } else if (status === "unauthenticated") {
//       router.push("/login");
//     }
//   }, [status, router]);

//   const handleConfirm = () => {
//     setShowPopup(false);
//     router.push("/");
//   };

//   return (
//     <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#0b0b0f] via-[#111] to-[#090909] text-white">
//       <AnimatePresence>
//         {showPopup && (
//           <motion.div
//             initial={{ opacity: 0, scale: 0.9 }}
//             animate={{ opacity: 1, scale: 1 }}
//             exit={{ opacity: 0, scale: 0.9 }}
//             className="bg-white text-black p-8 rounded-2xl shadow-2xl w-[90%] max-w-sm text-center space-y-4"
//           >
//             <CheckCircle className="mx-auto text-green-500 w-12 h-12" />
//             <h2 className="text-lg font-semibold">
//               Your account has been created!
//             </h2>
//             <p className="text-sm text-gray-600">
//               You can log in with your Google account or via email and password.
//             </p>
//             <button
//               onClick={handleConfirm}
//               className="w-full bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 transition"
//             >
//               Confirm
//             </button>
//           </motion.div>
//         )}
//       </AnimatePresence>
//     </div>
//   );
// }
