import React from 'react'
import './Admin.css'
import { useState, useEffect } from 'react'
import { collection, addDoc, setDoc, doc } from 'firebase/firestore'
import { db } from '../../services/firebase/firebaseConfig'
import { uploadImageToCloudinary } from '../../services/cloudinary/cloudinaryService'
import Swal from 'sweetalert2';


export const Admin = () => {
    const [image1, setImg1] = useState(null);
    const [image2, setImg2] = useState(null);
    const [image3, setImg3] = useState(null);
    const [image4, setImg4] = useState(null);
    const [image5, setImg5] = useState(null);
    const [image6, setImg6] = useState(null);
    const [image7, setImg7] = useState(null);
    const [image8, setImg8] = useState(null);
    const [image9, setImg9] = useState(null);
    const [image10, setImg10] = useState(null);
    const [category, setCategory] = useState('casas');
    const [nombre, setNombre] = useState('');
    const [imagePreview1, setImagePreview1] = useState('');
    const [imagePreview2, setImagePreview2] = useState('');
    const [imagePreview3, setImagePreview3] = useState('');
    const [imagePreview4, setImagePreview4] = useState('');
    const [imagePreview5, setImagePreview5] = useState('');
    const [imagePreview6, setImagePreview6] = useState('');
    const [imagePreview7, setImagePreview7] = useState('');
    const [imagePreview8, setImagePreview8] = useState('');
    const [imagePreview9, setImagePreview9] = useState('');
    const [imagePreview10, setImagePreview10] = useState('');

    const handleNombre = (e) => {
        setNombre(e.target.value);
    }

    const handleCategory = (e) => {
        const selectedCategory = e.target.value;
        setCategory(selectedCategory);
    }


    const handleImage1Change = (e) => {
        const file = e.target.files[0];
        setImg1(file);
        // Mostrar la vista previa de la imagen
        const reader = new FileReader();
        reader.onload = () => {
            setImagePreview1(reader.result);
        };
        reader.readAsDataURL(file);
    }

    const handleImage2Change = (e) => {
        const file = e.target.files[0];
        setImg2(file);
        // Mostrar la vista previa de la imagen
        const reader = new FileReader();
        reader.onload = () => {
            setImagePreview2(reader.result);
        };
        reader.readAsDataURL(file);
    }
    const handleImage3Change = (e) => {
        const file = e.target.files[0];
        setImg3(file);
        // Mostrar la vista previa de la imagen
        const reader = new FileReader();
        reader.onload = () => {
            setImagePreview3(reader.result);
        };
        reader.readAsDataURL(file);
    }
    const handleImage4Change = (e) => {
        const file = e.target.files[0];
        setImg4(file);
        // Mostrar la vista previa de la imagen
        const reader = new FileReader();
        reader.onload = () => {
            setImagePreview4(reader.result);
        };
        reader.readAsDataURL(file);
    }
    const handleImage5Change = (e) => {
        const file = e.target.files[0];
        setImg5(file);
        // Mostrar la vista previa de la imagen
        const reader = new FileReader();
        reader.onload = () => {
            setImagePreview5(reader.result);
        };
        reader.readAsDataURL(file);
    }
    const handleImage6Change = (e) => {
        const file = e.target.files[0];
        setImg6(file);
        // Mostrar la vista previa de la imagen
        const reader = new FileReader();
        reader.onload = () => {
            setImagePreview6(reader.result);
        };
        reader.readAsDataURL(file);
    }
    const handleImage7Change = (e) => {
        const file = e.target.files[0];
        setImg7(file);
        // Mostrar la vista previa de la imagen
        const reader = new FileReader();
        reader.onload = () => {
            setImagePreview7(reader.result);
        };
        reader.readAsDataURL(file);
    }

    const handleImage8Change = (e) => { 
        const file = e.target.files[0];
        setImg8(file);
        // Mostrar la vista previa de la imagen
        const reader = new FileReader();
        reader.onload = () => {
            setImagePreview8(reader.result);
        };
        reader.readAsDataURL(file);
    }
    const handleImage9Change = (e) => {
        const file = e.target.files[0];
        setImg9(file);
        // Mostrar la vista previa de la imagen
        const reader = new FileReader();
        reader.onload = () => {
            setImagePreview9(reader.result);
        };
        reader.readAsDataURL(file);
    }
    const handleImage10Change = (e) => {
        const file = e.target.files[0];
        setImg10(file);
        // Mostrar la vista previa de la imagen
        const reader = new FileReader();
        reader.onload = () => {
            setImagePreview10(reader.result);
        };
        reader.readAsDataURL(file);
    }



    const addProduct = async (e) => {
        e.preventDefault();
        const nombre = document.getElementById('nombre').value;
        const descripcion = document.getElementById('descripcion').value;
        const precio = parseInt(document.getElementById('precio').value);
        const stock = document.getElementById('stock').checked;
        const destacados = document.getElementById('destacados').checked;
        const ubicacion = document.getElementById('ubicacion').value;
        const superficie = parseInt(document.getElementById('superficie').value);
        const zona = document.getElementById('zona').value;
        let ambientes = 0;
        let banios = 0;
        let dormitorios = 0;
        let subcategoria = '';
        if (category === 'casas' || category === 'departamentos' || category === 'locales') {
            ambientes = parseInt(document.getElementById('ambientes').value);
            banios = parseInt(document.getElementById('banios').value);
            dormitorios = parseInt(document.getElementById('dormitorios')?.value);
            subcategoria = document.getElementById('subcategoria').value;
        }
        if (category === 'terrenos') {
            subcategoria = document.getElementById('subcategoria').value;
        }

        const nombreProducto = nombre.toUpperCase().replace(/\s+/g, '-');

        let imageUrl1 = '';
        if (image1) {
            try {
                imageUrl1 = await uploadImageToCloudinary(image1, `propiedades/${category}/${nombre}`);
            } catch (error) {
                console.error('Error uploading image1:', error);
            }
        }
        let imageUrl2 = '';
        if (image2) {
            try {
                imageUrl2 = await uploadImageToCloudinary(image2, `propiedades/${category}/${nombre}`);
            } catch (error) {
                console.error('Error uploading image2:', error);
            }
        }
        let imageUrl3 = '';
        if (image3) {
            try {
                imageUrl3 = await uploadImageToCloudinary(image3, `propiedades/${category}/${nombre}`);
            } catch (error) {
                console.error('Error uploading image3:', error);
            }
        }
        let imageUrl4 = '';
        if (image4) {
            try {
                imageUrl4 = await uploadImageToCloudinary(image4, `propiedades/${category}/${nombre}`);
            } catch (error) {
                console.error('Error uploading image4:', error);
            }
        }
        let imageUrl5 = '';
        if (image5) {
            try {
                imageUrl5 = await uploadImageToCloudinary(image5, `propiedades/${category}/${nombre}`);
            } catch (error) {
                console.error('Error uploading image5:', error);
            }
        }
        let imageUrl6 = '';
        if (image6) {
            try {
                imageUrl6 = await uploadImageToCloudinary(image6, `propiedades/${category}/${nombre}`);
            } catch (error) {
                console.error('Error uploading image6:', error);
            }
        }
        let imageUrl7 = '';
        if (image7) {
            try {
                imageUrl7 = await uploadImageToCloudinary(image7, `propiedades/${category}/${nombre}`);
            } catch (error) {
                console.error('Error uploading image7:', error);
            }
        }
        let imageUrl8 = '';
        if (image8) {
            try {
                imageUrl8 = await uploadImageToCloudinary(image8, `propiedades/${category}/${nombre}`);
            } catch (error) {
                console.error('Error uploading image8:', error);
            }
        }
        let imageUrl9 = '';
        if (image9) {
            try {
                imageUrl9 = await uploadImageToCloudinary(image9, `propiedades/${category}/${nombre}`);
            } catch (error) {
                console.error('Error uploading image9:', error);
            }
        }
        let imageUrl10 = '';
        if (image10) {
            try {
                imageUrl10 = await uploadImageToCloudinary(image10, `propiedades/${category}/${nombre}`);
            } catch (error) {
                console.error('Error uploading image10:', error);
            }
        }








        const nuevoProducto = {
            nombre: nombre,
            stock: stock,
            destacados: destacados,
            precio: precio,
            categoria: category,
            descripcion: descripcion,
            ubicacion: ubicacion,
            superficie: superficie,
            zona: zona,
            ambientes: ambientes,
            banios: banios,
            dormitorios: dormitorios,
            subcategoria: subcategoria,
            img1: imageUrl1,
            img2: imageUrl2,
            img3: imageUrl3,
            img4: imageUrl4,
            img5: imageUrl5,
            img6: imageUrl6,
            img7: imageUrl7,
            img8: imageUrl8,
            img9: imageUrl9,
            img10: imageUrl10
        }
        // Replace 'your-desired-id' with the desired ID for the document
        const productRef = doc(db, 'propiedades', nombreProducto);
        setDoc(productRef, nuevoProducto)

            .then(() => {
                Swal.fire({
                    icon: 'success',
                    title: 'Producto agregado',
                    showConfirmButton: false,
                    timer: 1500
                })
            })
            .catch((error) => {
                Swal.fire({
                    icon: 'error',
                    title: 'Error al agregar producto',
                    showConfirmButton: false,
                    timer: 1500
                })
            })

    }
    return (
        <div className="adminContainer">
            <form className="adminForm" onSubmit={(e) => { e.preventDefault(); addProduct(e); }}>
                <h1>Administrar Productos</h1>
                <div className="form-group">
                    <label htmlFor="name">Nombre:</label>
                    <input type="text" id="nombre" name="nombre" required value={nombre} onChange={handleNombre} />

                </div>

                <div className="form-group">
                    <label htmlFor="descripcion">Descripcion:</label>
                    <textarea type="" id="descripcion" name="descripcion" />
                </div>
                <div className="form-group">
                    <label htmlFor="precio">Precio:</label>
                    <input type="number" id="precio" name="precio" required />
                </div>
                <div className="form-group">
                    <label htmlFor="stock">Stock:</label>
                    <input type="checkbox" id="stock" name="stock" className='stock' />
                    <label htmlFor="destacados">Destacados:</label>
                    <input type="checkbox" id="destacados" name="destacados" className='destacados' />
                </div>
                <div className="form-group">

                    <label htmlFor="category">Categoría:</label>
                    <select name="category" id="category" required value={category} onChange={handleCategory}>
                        <option value="casas">Casas</option>
                        <option value="departamentos">Departamentos</option>
                        <option value="locales">Locales</option>
                        <option value="terrenos">Terrenos</option>
                        <option value="campos">Campos</option>
                    </select>
                </div>
                <div className="form-group">
                    <label htmlFor="ubicacion">Ubicación:</label>
                    <input type="text" id="ubicacion" name="ubicacion" required />
                    <label htmlFor='zona'>Zona:</label>
                    <input type="text" id="zona" name="zona" required />
                </div>

                <div className="form-group category">
                    {(category === 'casas' || category === 'departamentos') && (<>
                        <label htmlFor="superficie">Superficie en m2:</label>
                        <input type="number" id="superficie" name="superficie" required />
                        <label htmlFor="ambientes">Ambientes:</label>
                        <input type="number" id="ambientes" name="ambientes" required />
                        <label htmlFor="dormitorios">Dormitorios:</label>
                        <input type="number" id="dormitorios" name="dormitorios" required />
                        <label htmlFor="banios">Baños:</label>
                        <input type="number" id="banios" name="banios" required />
                    </>)}
                    {category === 'casas' && (<>
                        <label htmlFor='subcategoria'>Subcategoría:</label>
                        <select name="subcategoria" id="subcategoria" required>
                            <option value="casas">Casas</option>
                            <option value="duplex">Duplex</option>
                            <option value="quintas">Quintas</option>
                            <option value="chacras">Chacras</option>
                        </select>
                    </>)}
                    {category === 'departamentos' && (<>
                        <label htmlFor='subcategoria'>Subcategoría:</label>
                        <select name="subcategoria" id="subcategoria" required>
                            <option value="departamentos">Departamentos</option>
                            <option value="monoambientes">Monoambientes</option>
                            <option value="ph">PH</option>
                        </select>
                    </>)}

                    {category === 'campos' && (<>
                        <div className="form-group">
                            <label htmlFor="superficie">Superficie en Ha:</label>
                            <input type="number" id="superficie" name="superficie" required />
                        </div>

                    </>)}
                    {category === 'terrenos' && (<>
                        <div className="form-group">
                            <label htmlFor="superficie">Superficie en m2:</label>
                            <input type="number" id="superficie" name="superficie" required />
                        </div>
                        <label htmlFor='subcategoria'>Subcategoría:</label>
                        <select name="subcategoria" id="subcategoria" required>
                            <option value="barrioscerrados">Barrios Cerrados</option>
                            <option value="barriosabiertos">Barrios Abiertos</option>
                            <option value="paraedificios">Para Edificios</option>
                        </select>
                    </>)}
                    {category === 'locales' && (<>
                        <div className="form-group">
                            <label htmlFor="superficie">Superficie en m2:</label>
                            <input type="number" id="superficie" name="superficie" required />
                        </div>
                        <label htmlFor="ambientes">Ambientes:</label>
                        <input type="number" id="ambientes" name="ambientes" required />
                        <label htmlFor="banios">Baños:</label>
                        <input type="number" id="banios" name="banios" required />
                        <label htmlFor='subcategoria'>Subcategoría:</label>
                        <select name="subcategoria" id="subcategoria" required>
                            <option value="locales">Locales</option>
                            <option value="oficinas">Oficinas</option>
                            <option value="galpones">Galpones</option>
                        </select>
                    </>)}
                </div>

                <label htmlFor="imagen">Imagen 1:</label>
                <input type="file" id="img1" name="imagen1" onChange={handleImage1Change} />
                {imagePreview1 && <img src={imagePreview1} alt="Preview" style={{ maxWidth: '100px' }} />}
                <label htmlFor="imagen">Imagen 2:</label>
                <input type="file" id="img2" name="imagen2" onChange={handleImage2Change} />
                {imagePreview2 && <img src={imagePreview2} alt="Preview" style={{ maxWidth: '100px' }} />}


                <label htmlFor="imagen">Imagen 3:</label>
                <input type="file" id="img3" name="imagen3" onChange={handleImage3Change} />
                {imagePreview3 && <img src={imagePreview3} alt="Preview" style={{ maxWidth: '100px' }} />}

                <label htmlFor="imagen">Imagen 4:</label>
                <input type="file" id="img4" name="imagen4" onChange={handleImage4Change} />
                {imagePreview4 && <img src={imagePreview4} alt="Preview" style={{ maxWidth: '100px' }} />}
                <label htmlFor="imagen">Imagen 5:</label>
                <input type="file" id="img5" name="imagen5" onChange={handleImage5Change} />
                {imagePreview5 && <img src={imagePreview5} alt="Preview" style={{ maxWidth: '100px' }} />}
                <label htmlFor="imagen">Imagen 6:</label>
                <input type="file" id="img6" name="imagen6" onChange={handleImage6Change} />
                {imagePreview6 && <img src={imagePreview6} alt="Preview" style={{ maxWidth: '100px' }} />}
                <label htmlFor="imagen">Imagen 7:</label>
                <input type="file" id="img7" name="imagen7" onChange={handleImage7Change} />
                {imagePreview7 && <img src={imagePreview7} alt="Preview" style={{ maxWidth: '100px' }} />}
                <label htmlFor="imagen">Imagen 8:</label>
                <input type="file" id="img8" name="imagen8" onChange={handleImage8Change} />
                {imagePreview8 && <img src={imagePreview8} alt="Preview" style={{ maxWidth: '100px' }} />}
                <label htmlFor="imagen">Imagen 9:</label>
                <input type="file" id="img9" name="imagen9" onChange={handleImage9Change} />
                {imagePreview9 && <img src={imagePreview9} alt="Preview" style={{ maxWidth: '100px' }} />}
                <label htmlFor="imagen">Imagen 10:</label>
                <input type="file" id="img10" name="imagen10" onChange={handleImage10Change} />
                {imagePreview10 && <img src={imagePreview10} alt="Preview" style={{ maxWidth: '100px' }} />}
                <button className="Button" type='submit'>Agregar</button>
            </form>
        </div>
    )
}

export default Admin
