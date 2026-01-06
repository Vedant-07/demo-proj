export const Item = ({ id, title, desc, price }) => {
  return (
    <>
      <div key={id} className="card w-96 bg-base-100 card-md shadow-sm">
        <div className="card-body">
          <h2 className="card-title">{title}</h2>
          <p>{desc}</p>
          <div className="justify-end card-actions">
            <button className="btn btn-primary">Buy Now @{price}</button>
          </div>
        </div>
      </div>
    </>
  );
};
