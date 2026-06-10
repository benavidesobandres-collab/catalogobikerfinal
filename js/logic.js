export const levenshtein = (a, b) => {
  const m = Array(b.length + 1)
    .fill()
    .map(() => Array(a.length + 1).fill(0));
  for (let i = 0; i <= a.length; i++) m[0][i] = i;
  for (let j = 0; j <= b.length; j++) m[j][0] = j;
  for (let j = 1; j <= b.length; j++) {
    for (let i = 1; i <= a.length; i++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      m[j][i] = Math.min(
        m[j - 1][i] + 1,
        m[j][i - 1] + 1,
        m[j - 1][i - 1] + cost,
      );
    }
  }
  return m[b.length][a.length];
};

export const insertionSort = (data, key) => {
  let arr = [...data];
  for (let i = 1; i < arr.length; i++) {
    let actual = arr[i];
    let j = i - 1;
    while (j >= 0 && arr[j][key] < actual[key]) {
      arr[j + 1] = arr[j];
      j--;
    }
    arr[j + 1] = actual;
  }
  return arr;
};

export const manejarFavorito = (id) => {
  let favs = JSON.parse(localStorage.getItem("misFavsMoto")) || [];
  id = id.toString();
  if (favs.includes(id)) {
    favs = favs.filter((f) => f !== id);
  } else {
    favs.push(id);
  }
  localStorage.setItem("misFavsMoto", JSON.stringify(favs));
};
