// 'use client';

// import { useSignUpForm } from './useSignUpForm';
// import { VerificationModal } from './VerificationModal';

// // Example component showing how to use the updated components
// const SignUpFormExample = () => {
//   const {
//     // Form state
//     firstName,
//     setFirstName,
//     lastName,
//     setLastName,
//     phoneNumber,
//     setPhoneNumber,
//     email,
//     setEmail,
//     password,
//     setPassword,
//     confirmPassword,
//     setConfirmPassword,
//     termsAccepted,
//     toggleTerms,
    
//     // Modal state
//     showVerificationModal,
//     closeVerificationModal,
    
//     // Actions
//     handleSubmit,
//     handleVerificationMethod,
    
//     // Loading states
//     isMutating,
//     isVerificationLoading,
//   } = useSignUpForm();

//   return (
//     <div className="max-w-md mx-auto p-6">
//       <h2 className="text-2xl font-bold mb-6">Sign Up</h2>
      
//       <form onSubmit={handleSubmit} className="space-y-4">
//         <div>
//           <label className="block text-sm font-medium mb-1">First Name</label>
//           <input
//             type="text"
//             value={firstName}
//             onChange={(e) => setFirstName(e.target.value)}
//             className="w-full p-2 border rounded"
//             required
//           />
//         </div>
        
//         <div>
//           <label className="block text-sm font-medium mb-1">Last Name</label>
//           <input
//             type="text"
//             value={lastName}
//             onChange={(e) => setLastName(e.target.value)}
//             className="w-full p-2 border rounded"
//             required
//           />
//         </div>
        
//         <div>
//           <label className="block text-sm font-medium mb-1">Phone Number</label>
//           <input
//             type="tel"
//             value={phoneNumber || ''}
//             onChange={(e) => setPhoneNumber(e.target.value)}
//             className="w-full p-2 border rounded"
//             required
//           />
//         </div>
        
//         <div>
//           <label className="block text-sm font-medium mb-1">Email</label>
//           <input
//             type="email"
//             value={email}
//             onChange={(e) => setEmail(e.target.value)}
//             className="w-full p-2 border rounded"
//           />
//         </div>
        
//         <div>
//           <label className="block text-sm font-medium mb-1">Password</label>
//           <input
//             type="password"
//             value={password}
//             onChange={(e) => setPassword(e.target.value)}
//             className="w-full p-2 border rounded"
//             required
//           />
//         </div>
        
//         <div>
//           <label className="block text-sm font-medium mb-1">Confirm Password</label>
//           <input
//             type="password"
//             value={confirmPassword}
//             onChange={(e) => setConfirmPassword(e.target.value)}
//             className="w-full p-2 border rounded"
//             required
//           />
//         </div>
        
//         <div className="flex items-center">
//           <input
//             type="checkbox"
//             checked={termsAccepted}
//             onChange={toggleTerms}
//             className="mr-2"
//             required
//           />
//           <label className="text-sm">I agree to the terms and conditions</label>
//         </div>
        
//         <button
//           type="submit"
//           disabled={isMutating}
//           className="w-full bg-orange-500 text-white py-2 rounded disabled:bg-orange-300"
//         >
//           {isMutating ? 'Processing...' : 'Sign Up'}
//         </button>
//       </form>
      
//       {/* Verification Modal */}
//       <VerificationModal
//         isOpen={showVerificationModal}
//         onClose={closeVerificationModal}
//         onSelect={handleVerificationMethod}
//         isLoading={isVerificationLoading}
//       />
//     </div>
//   );
// };

// export default SignUpFormExample; 