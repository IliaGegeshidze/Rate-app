// fixing bugs

async function getUserName(id) {
  const res = await fetch(`https://api.example.com/users/${id}`);
  const data = await res.json();
  return data.name;
}

getUserName(1).then(console.log);
