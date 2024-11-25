// export default (payload = null) => {
//   const query = [];
//   if (payload)
//     Object.entries(payload).forEach(([key, value]) => {
//       if (value) query.push(`${key}=${value}`);
//     });
//   return query;
// };
//
//

export default (payload = null) => {
  const query = [];
  if (payload) {
    Object.entries(payload).forEach(([key, value]) => {
      if (value) {
        // Если значение - это объект, сериализуем его в строку JSON
        if (typeof value === 'object') {
          query.push(`${key}=${encodeURIComponent(JSON.stringify(value))}`);
        } else {
          query.push(`${key}=${encodeURIComponent(value)}`);
        }
      }
    });
  }
  return query;
};


