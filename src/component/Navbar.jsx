const navbar = () => {
  return (
    <div>
    <nav className="flex justify-between p-5 bg-black text-white">
      <h1 className="text-3xl font-bold">Campus Connect</h1>
      <ul className="flex gap-5">
        <li>home</li>
        <li>about</li>
        <li>contact</li>
      </ul>
    </nav>
    </div>
  );
};

export default navbar;