import React from 'react';
import NotFoundImage from '../../images/404 Error-pana (1).svg';

export default function Notfound() {
  return (
    <>
      <div
        className="d-flex justify-content-center align-items-center"
        style={{ minHeight: '70vh' }}
      >
        <img src={NotFoundImage} className="img-fluid w-50" alt="Not Found" />
      </div>
    </>
  );
}
