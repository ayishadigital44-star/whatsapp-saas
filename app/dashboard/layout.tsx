export default function DashboardLayout({
 children,
}: {
 children: React.ReactNode;
}) {

 return (

   <div>

     <nav className="p-4 bg-black text-white">
       Dashboard
     </nav>

     <main className="p-4">
       {children}
     </main>

   </div>

 );

}