import Swal from "sweetalert2";

export default function LoginPage() {
	const handleSubmit = async (e: React.FormEvent) => {
	  e.preventDefault();
	  const target = e.target as HTMLFormElement;
	  const emailInput = target.elements.namedItem('email') as HTMLInputElement; // Lebih aman menggunakan name
	  const passwordInput = target.elements.namedItem('password') as HTMLInputElement; // Lebih aman menggunakan name
  
	  const email = emailInput?.value;
	  const password = passwordInput?.value;
  
	  try {
		const response = await fetch(`${import.meta.env.VITE_BACKEND_URL}/api/login`, {
		  method: 'POST',
		  headers: {
			'Content-Type': 'application/json',
		  },
		  body: JSON.stringify({ email, password }),
		});
  
		const data = await response.json();

		if (response.ok) {
			localStorage.setItem('authToken', data.token); // Asumsi backend mengembalikan token di properti 'token'
			Swal.fire({
			  title: "Berhasil Login!",
			  text: "Anda sudah login.",
			  icon: "success",
			}).then((res) => {
			  if (res.isConfirmed) {
				console.log(data)
				window.location.href = '/admin'
			  }
			});
		} else {
			Swal.fire({
				title: "Gagal Login!",
				text: data.message,
				icon: "error",
			  })
		  console.error('Login gagal:', data);
		}
	  } catch (error) {
		alert('Terjadi kesalahan saat menghubungi server.');
		console.error('Error login:', error);
	  }
	};
  
	return (
	  <div className=" bg-background w-full flex items-center justify-center text-primary dark:bg-backgroundDark pt-20 dark:text-white h-screen">
		<div className="bg-white dark:bg-black !border dark:border-0 text-center !p-10 !border-gray-800 w-[90%] md:w-[450px] h-auto rounded-2xl">
		  <h1 className="text-center font-bold text-2xl">Login Tineezy Admin</h1>
		  <form onSubmit={handleSubmit} className="flex flex-col gap-5 !my-8">
			<input
			  type="email"
			  name="email"
			  placeholder="Masukan Email.."
			  className="w-full !py-4 !px-3 !bg-gray-800  rounded-lg"
			  required // Tambahkan validasi form
			/>
			<input
			  type="password"
			  name="password"
			  placeholder="Masukan Password.."
			  className="w-full !py-4 !px-3 !bg-gray-800  rounded-lg"
			  required // Tambahkan validasi form
			/>
			<button type="submit" className="btn !text-center !bg-yellow-600 hover:bg-blue-500 transition-all ease-in-out cursor-pointer text-white !rounded-2xl !py-3">
			  Login
			</button>
		  </form>
		</div>
	  </div>
	);
  }