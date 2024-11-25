// import axios from 'axios';
//
// function serializeQueryParams(params) {
//   return Object.keys(params)
//     .map(key => `${encodeURIComponent(key)}=${encodeURIComponent(params[key])}`)
//     .join('&');
// }
//
// export default {
//   // Поиск пользователей по запросу
//   users(query) {
//     if (Array.isArray(query)) return axios.get(`account/search?${serializeQueryParams(query)}&isDeleted=false`);
//     if (typeof query === 'string') return axios.get(`account/search?${query}`);
//     if (Array.isArray(query)) return axios.get(`friends?statusCode=FRIEND&${serializeQueryParams(query)}`);
//     if (typeof query === 'string') return axios.get(`friends?statusCode=FRIEND&${query}`);
//
//     throw new TypeError('Недопустимое значение запроса');
//   },
//
//   recomendationFrends(query) {
//     if (Array.isArray(query)) return axios.get(`account/search?${query.join('&')}&isDeleted=false&showFriends=false`)
//   },
//   // Поиск постов по запросу
//   posts(query) {
//     if (Array.isArray(query))
//       return axios.get(`post?${query.join('&')}&sort=time,desc&isDeleted=false`);
//     if (typeof query === 'string') return axios.get(`post?${query}`);
//
//     throw new TypeError('Недопустимое значение запроса');
//   },
// };

// import axios from 'axios';
//
// function serializeQueryParams(params) {
//   return Object.keys(params)
//       .map(key => `${encodeURIComponent(key)}=${encodeURIComponent(params[key])}`)
//       .join('&');
// }
//
// export default {
//   // Поиск пользователей по запросу
//   users(query) {
//     console.log('Query: ', query);
//     if (Array.isArray(query)) return axios.get(`account/search?${serializeQueryParams(query)}&isDeleted=false`);
//     if (typeof query === 'string') return axios.get(`account/search?${query}`);
//     if (Array.isArray(query)) return axios.get(`friends?statusCode=FRIEND&${serializeQueryParams(query)}`);
//     if (typeof query === 'string') return axios.get(`friends?statusCode=FRIEND&${query}`);
//
//     throw new TypeError('Недопустимое значение запроса');
//   },
//
//   recomendationFrends(query) {
//     if (Array.isArray(query)) return axios.get(`account/search?${query.join('&')}&isDeleted=false&showFriends=false`)
//   },
//   // Поиск постов по запросу
//   posts(query) {
//     if (Array.isArray(query))
//       return axios.get(`post?${query.join('&')}&sort=time,desc&isDeleted=false`);
//     if (typeof query === 'string') return axios.get(`post?${query}`);
//
//     throw new TypeError('Недопустимое значение запроса');
//   },
// };

import axios from 'axios';

function serializeQueryParams(params) {
  return Object.keys(params)
      .map(key => {
        const value = params[key];
        // Если значение - объект, извлекаем из него поле value (если оно существует)
        const paramValue = typeof value === 'object' && value !== null ? value.value || JSON.stringify(value) : value;
        return `${encodeURIComponent(key)}=${encodeURIComponent(paramValue)}`;
      })
      .join('&');
}

export default {
  // Поиск пользователей по запросу
  users(query) {
    console.log('Query: ', query);

    // Преобразуем объекты в нужное значение, если нужно
    if (Array.isArray(query)) return axios.get(`account/search?${serializeQueryParams(query)}&isDeleted=false`);
    if (typeof query === 'string') return axios.get(`account/search?${query}`);
    if (Array.isArray(query)) return axios.get(`friends?statusCode=FRIEND&${serializeQueryParams(query)}`);
    if (typeof query === 'string') return axios.get(`friends?statusCode=FRIEND&${query}`);

    throw new TypeError('Недопустимое значение запроса');
  },

  recomendationFrends(query) {
    if (Array.isArray(query)) return axios.get(`account/search?${query.join('&')}&isDeleted=false&showFriends=false`);
  },
  // Поиск постов по запросу
  posts(query) {
    if (Array.isArray(query))
      return axios.get(`post?${query.join('&')}&sort=time,desc&isDeleted=false`);
    if (typeof query === 'string') return axios.get(`post?${query}`);

    throw new TypeError('Недопустимое значение запроса');
  },
};
