import axios from "axios";
import "./App.css";
import { useState, useEffect } from "react";

function App() {
  const [book, setBook] = useState([]);
  const [searchTerm, setSearchTerm] = useState(""); //        เพิ่ม State สำหรับเก็บคำค้นหา

  //  ใช้ useEffect มาทำหน้าที่เป็น Debounce
  useEffect(() => {
    // ถ้าช่องค้นหาว่างเปล่า ไม่ต้องทำอะไร (หรือจะสั่งเคลียร์ผลลัพธ์ก็ได้)
    if (searchTerm === "") {
        setBook([]);
        return;
    }

    // ตั้งเวลาว่า "อีก 500ms ให้ยิง API นะ"
    const delaySearch = setTimeout(() => {
      findInfo(searchTerm);
    }, 500);

    // Cleanup Function: ถ้าระหว่างรอ 500ms มีการพิมพ์เพิ่ม (searchTerm เปลี่ยน) 
    // ให้ "ยกเลิกการจับเวลาเดิม" ทิ้งซะ แล้วเริ่มนับใหม่
    return () => clearTimeout(delaySearch);

  }, [searchTerm]); // ทำงานทุกครั้งที่ searchTerm เปลี่ยน

  const findInfo = async (text) => {
    try {
        const respons = await axios.get(
            `https://www.googleapis.com/books/v1/volumes?q=${text}`
        );
        // เช็คว่ามีข้อมูลไหม ป้องกัน Error
        if(respons.data.items) {
             setBook(respons.data.items);
        }
    } catch (error) {
        console.log(error);
    }
  };

  return (
    <div className="App">
      <div className="title">
        <h2>Find a Book</h2>
      </div>
      <div className="input-bar">
        <input
          type="text"
          placeholder="Type to search..."
          //   เมื่อพิมพ์ ให้เก็บค่าลง State อย่างเดียว (ยังไม่ยิง API)
          onChange={(event) => setSearchTerm(event.target.value)}
        />
      </div>
      <div className="content-detail">
        <ul>
          {book.map((item) => (
            <li key={item.id}>
              {item.volumeInfo.title}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default App;