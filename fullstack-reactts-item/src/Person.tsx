import {use, useState} from 'react';

export interface Person { 
    name: string;
    age: number;
    isMarried: boolean;
};


export const Person = (props: Person) => {
    const [isShowInfo, setShowInfo] = useState<boolean> (false);
    const toggleInfo = () => {
        setShowInfo((prev) => !prev);
    }

    const [personBio, setPersonBio] = useState<string | null> (null);

    const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        setPersonBio(event.target.value);
    }

  return (
    <div>
        {isShowInfo && (
            <>
                <h2>Name: {props.name}</h2>
                <p>Age: {props.age}</p>
                <p>Married: {props.isMarried ? "Yes" : "No"}</p>
                <p>Bio: {!personBio ? "Bio not available" : personBio}</p>
                <p>
                <input type="text" placeholder='Enter Bio' onChange={handleChange} />
                </p>
            </>
        )}

        <button onClick={toggleInfo}>Toggle Info</button>
    </div>
  );
}
