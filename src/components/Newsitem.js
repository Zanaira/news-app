import React, { Component } from "react";

export class Newsitem extends Component {
  render() {
    let { title, description, imgUrl, newsUrl, author, date ,source} = this.props; // destructuring
    return (
      <div className="my-3">
        
        <div className="card">
          <span className="position-absolute top-0  translate-middle badge rounded-pill bg-danger" style={{left:"50%",zIndex:"1"}}>
                {source}        
              </span>
          <img
            src={!imgUrl?"https://spacenews.com/wp-content/uploads/2023/08/64e8c69fe89f6b09ef24da1c_ExGZVZjF2AKBI-HAiP7bgK5QrupVn4xedeh_IndAXO0ZbKUL9xFIayI324OZmFn3WXl_4C-GpFn5cXSAz0-hsDjrYFcp9-OXSX_8mzLTwidXnCP3rKgntQitysd-0EY9_JNjwtvz3gWf4btR4pX5cw.png": imgUrl}
            className="card-img-top"
            alt="..."
          />
          <div className="card-body">
            
            <h5 className="card-title">
              {title}{" "}
              
            </h5>
            <p className="card-text">{description}</p>
            <p className="card-text">
              <small className="text-muted">
                By {!author ? "Unknown" : author} on{" "}
                {new Date(date).toGMTString()}
              </small>
            </p>
            <a
              href={newsUrl}
              target="_blank"
              rel="noreferrer"
              className="btn btn-sm btn-dark"
            >
              Read More
            </a>
          </div>
        </div>
      </div>
    );
  }
}

export default Newsitem;
