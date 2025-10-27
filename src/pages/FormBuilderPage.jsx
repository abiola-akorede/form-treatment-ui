import React, { useState } from "react";
import { DndContext, useDraggable, useDroppable } from "@dnd-kit/core";
import { v4 as uuidv4 } from "uuid";
import "../styles/formbuilder.scss";

const availableFields = [
  { type: "text", label: "Text Field" },
  { type: "email", label: "Email Field" },
  { type: "number", label: "Number Field" },
  { type: "date", label: "Date Field" },
  { type: "radio", label: "Radio Field" },
];

const DraggableField = ({ field }) => {
  const { attributes, listeners, setNodeRef, transform } = useDraggable({
    id: field.type,
    data: field,
  });

  const style = {
    transform: transform ? `translate(${transform.x}px, ${transform.y}px)` : undefined,
    zIndex: transform ? 9999 : "auto",
  };

  return (
    <div ref={setNodeRef} {...listeners} {...attributes} style={style} className="field-item">
      {field.label}
    </div>
  );
};

const DropZone = ({ children }) => {
  const { setNodeRef, isOver } = useDroppable({ id: "dropzone" });

  return (
    <div
      ref={setNodeRef}
      className={`drop-zone ${isOver ? "active" : ""}`}
    >
      {children.length > 0 ? (
        children
      ) : (
        <p style={{ textAlign: "center", color: "#999" }}>
          Drag fields here to build your form
        </p>
      )}
    </div>
  );
};

const FormBuilderPage = () => {
  const [fields, setFields] = useState([]);

  const handleDragEnd = (event) => {
    const { over, active } = event;
    if (over && over.id === "dropzone") {
      const newField = { ...active.data.current, id: uuidv4() };
      setFields((prev) => [...prev, newField]);
    }
  };

  return (
    <DndContext onDragEnd={handleDragEnd}>
      <div className="form-builder-container">
        <div className="field-list">
          <h3>Available Fields</h3>
          {availableFields.map((field) => (
            <DraggableField key={field.type} field={field} />
          ))}
        </div>

        <DropZone>
          {fields.map((field) => (
            <div key={field.id} className="dropped-field">
              {field.label}
            </div>
          ))}
        </DropZone>
      </div>
    </DndContext>
  );
};

export default FormBuilderPage;



// import React, { useState } from "react";
// import { DndContext, useDraggable } from "@dnd-kit/core";
// import DropZone from "../components/FormBuilder/DropZone";
// import FormPreview from "../components/FormBuilder/FormPreview";
// import { v4 as uuidv4 } from "uuid";
// import { Card, Row, Col, Typography } from "antd";
// import "../styles/formbuilder.scss";

// const { Title } = Typography;

// const availableFields = [
//   { type: "text", label: "Text Field" },
//   { type: "select", label: "Select Box" },
//   { type: "date", label: "Date Picker" },
// ];

// const DraggableField = ({ field }) => {
//   const { attributes, listeners, setNodeRef, transform } = useDraggable({
//     id: field.type,
//     data: field,
//   });

//   const style = transform
//     ? { transform: `translate(${transform.x}px, ${transform.y}px)` }
//     : undefined;

//   return (
//     <Card
//       ref={setNodeRef}
//       {...listeners}
//       {...attributes}
//       style={{ ...style, textAlign: "center", marginBottom: "10px", cursor: "grab" }}
//     >
//       {field.label}
//     </Card>
//   );
// };

// const FormBuilderPage = () => {
//   const [fields, setFields] = useState([]);

//   const handleDragEnd = (event) => {
//     const { over, active } = event;
//     if (over && over.id === "drop-zone") {
//       setFields((prev) => [
//         ...prev,
//         { ...active.data.current, id: uuidv4() },
//       ]);
//     }
//   };

//   return (
//     <div style={{ padding: "40px" }}>
//       <Title level={2}>Form Builder</Title>
//       <DndContext onDragEnd={handleDragEnd}>
//         <Row gutter={24}>
//           <Col span={8}>
//             <Title level={4}>Available Fields</Title>
//             {availableFields.map((field) => (
//               <DraggableField key={field.type} field={field} />
//             ))}
//           </Col>
//           <Col span={16}>
//             <Title level={4}>Your Form</Title>
//             <DropZone>
//               <FormPreview fields={fields} />
//             </DropZone>
//           </Col>
//         </Row>
//       </DndContext>
//     </div>
//   );
// };

// export default FormBuilderPage;


// second version with drag and drop

// import React from "react";
// import { DndContext } from "@dnd-kit/core";
// import { useDispatch, useSelector } from "react-redux";
// import { addField } from "../features/forms/formsSlice";
// import DraggableField from "../components/FormBuilder/DraggableField";
// import DropZone from "../components/FormBuilder/DropZone";
// import FormPreview from "../components/FormBuilder/FormPreview";
// import { v4 as uuidv4 } from "uuid";
// import "../styles/formbuilder.scss";

// const availableFields = [
//   { type: "text", label: "Text Field" },
//   { type: "checkbox", label: "Checkbox" },
//   { type: "date", label: "Date Picker" },
// ];

// const FormBuilderPage = () => {
//   const dispatch = useDispatch();
//   const fields = useSelector((state) => state.forms.fields);

//   const handleDrop = (event) => {
//     const fieldType = event.active.id;
//     const field = availableFields.find((f) => f.type === fieldType);
//     if (field) {
//       dispatch(addField({ ...field, id: uuidv4() }));
//     }
//   };

//   return (
//     <div className="form-builder-container">
//       <h2>Form Builder</h2>
//       <div className="builder-grid">
//         <div className="left-panel">
//           <h3>Available Fields</h3>
//           {availableFields.map((field) => (
//             <div key={field.type} id={field.type}>
//               <DraggableField field={field} />
//             </div>
//           ))}
//         </div>

//         <DndContext onDragEnd={handleDrop}>
//           <div className="right-panel">
//             <h3>Form Preview</h3>
//             <DropZone>
//               <FormPreview fields={fields} />
//             </DropZone>
//           </div>
//         </DndContext>
//       </div>
//     </div>
//   );
// };

// export default FormBuilderPage;


// first version

// import React, { useState } from "react";
// import { Button, Card, Typography } from "antd";
// import { PlusOutlined } from "@ant-design/icons";
// import "./FormBuilderPage.scss";

// const { Title } = Typography;

// const FormBuilderPage = () => {
//   const [fields, setFields] = useState([]);

//   const addField = () => {
//     const newField = {
//       id: Date.now(),
//       label: `Field ${fields.length + 1}`,
//       type: "text",
//     };
//     setFields([...fields, newField]);
//   };

//   return (
//     <div className="form-builder-container">
//       <Card className="form-builder-card" bordered>
//         <Title level={3}>Form Builder</Title>

//         <div className="fields-list">
//           {fields.map((field) => (
//             <div key={field.id} className="field-item">
//               <label>{field.label}</label>
//               <input type={field.type} placeholder="Type something..." />
//             </div>
//           ))}
//         </div>

//         <Button
//           type="primary"
//           icon={<PlusOutlined />}
//           onClick={addField}
//           style={{ marginTop: "16px" }}
//         >
//           Add Field
//         </Button>
//       </Card>
//     </div>
//   );
// };

// export default FormBuilderPage;
