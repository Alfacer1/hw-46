import React, { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { fetchUsers, selectAllUsers, selectUsersStatus, selectUsersError } from '../features/users/usersSlice';

const UsersList = () => {

  const dispatch = useDispatch();
  const users = useSelector(selectAllUsers);
  const status = useSelector(selectUsersStatus);
  const error = useSelector(selectUsersError);

  useEffect(() => {
    if (status === 'idle') {
      dispatch(fetchUsers());
    }
  }, [status, dispatch]);

  let content;

  if (status === 'loading') {
    content = <h3>Завантаження даних...</h3>;
  } else if (status === 'succeeded') {
    content = (
      <ul>
        {users.map((user) => (
          <li key={user.id}>
            <strong>{user.name}</strong> ({user.email})
          </li>
        ))}
      </ul>
    );
  } else if (status === 'failed') {
    content = <h3>Помилка завантаження: {error}</h3>;
  }

  return (
    <section>
      <h1>Рефакторинг з асинхронними діями</h1>
      {content}
    </section>
  );
};

export default UsersList;