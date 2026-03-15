//Propiedades en Venta
const propiedades_venta = [
  {
    nombre: "Apartamento de lujo en zona exclusiva",
    src: "https://fotos.perfil.com/2018/09/21/trim/950/534/nueva-york-09212018-366965.jpg",
    descripcion:
      "Este apartamento de lujo está ubicado en una exclusiva zona residencial",
    ubicacion: " 123 Luxury Lane, Prestige Suburb, CA 45678",
    habitaciones: 4,
    baños: 4,
    costo: "5.000",
    smoke: false,
    pets: false,
  },
  {
    nombre: "Apartamento acogedor en la montaña",
    src: "https://cdn.bioguia.com/embed/3d0fb0142790e6b90664042cbafcb1581427139/furgoneta.jpg",
    descripcion:
      "Este apartamento acogedor está situado en lo alto de una montaña con impresionantes vistas",
    ubicacion: " 789 Mountain Road, Summit Peaks, CA 23456",
    habitaciones: 2,
    baños: 1,
    costo: "1.200",
    smoke: true,
    pets: true,
  },
  {
    nombre: "Penthouse de lujo con terraza panorámica",
    src: "https://resizer.glanacion.com/resizer/fhK-tSVag_8UGJjPMgWrspslPoU=/768x0/filters:quality(80)/cloudfront-us-east-1.images.arcpublishing.com/lanacionar/CUXVMXQE4JD5XIXX4X3PDZAVMY.jpg",
    descripcion:
      "Este penthouse de lujo ofrece una terraza panorámica con vistas espectaculares",
    ubicacion: " 567 Skyline Avenue, Skyview City, CA 56789",
    habitaciones: 3,
    baños: 3,
    costo: "4.500",
    smoke: false,
    pets: true,
  },
  {
    nombre: "Apartamento de lujo en el centro de la ciudad",
    src: "https://media.gettyimages.com/id/1459738540/es/foto/pasillo-moderno-con-percha-sala-de-estar-mesa-de-comedor-y-plantas-de-interior.jpg?s=612x612&w=0&k=20&c=urqv50kKXXbmE8Xiw-SaP36_rwJwyjz8M-wTXSv7sJk=",
    descripcion:
      "Lujoso y amplio apartamento ubicado en la zona comercial de la ciudad",
    ubicacion: " Ramal Ernesto Quintero, 39, Puerta 773, 77088",
    habitaciones: 5,
    baños: 3,
    costo: "10.000",
    smoke: true,
    pets: false,
  },
  {
    nombre: "Acogedora y amplia Casa a las afueras de la ciudad",
    src: "https://media.gettyimages.com/id/1354034882/es/foto/representaci%C3%B3n-3d-de-bungalow-moderno-y-acogedor.jpg?s=612x612&w=0&k=20&c=jKg2HEhMDB-iXuFdMuhZBAv0UjDKrP-pavFW7OWIn_Q=",
    descripcion: "Comoda y amplia casa para familia de varios integrantes",
    ubicacion: " Subida Marta Galindo 0 Esc. 509, Esc. 461, 94826",
    habitaciones: 6,
    baños: 3,
    costo: "7.000",
    smoke: true,
    pets: true,
  },
  {
    nombre: "Moderno Loft con acceso exclusivo en importante edificio centrico",
    src: "https://media.gettyimages.com/id/1285242400/es/foto/vista-panor%C3%A1mica-de-un-loft-de-apartamentos-en-un-estilo-industrial-de-nueva-york.jpg?s=612x612&w=0&k=20&c=8lGn4D8PwhP7qRhERarN_iJ85B6CsUwXsK6As7N6a1s=",
    descripcion:
      "Amplio Loft con posibilidades de actividad comercial para estudio",
    ubicacion: " Torrente Carlota Ulloa, 71, Puerta 028",
    habitaciones: 1,
    baños: 1,
    costo: "12.000",
    smoke: false,
    pets: false,
  },
  {
    nombre: "Casa de campo en el exterior de la ciudad",
    src: "https://media.gettyimages.com/id/1130968842/es/foto/abandoned-country-home.jpg?s=612x612&w=0&k=20&c=BFjZXTNXcFS6lmGIRJkZRv0Fs0nqP7Opmx9Wu0jN1K4=",
    descripcion:
      "Pequeña casa ubicada en el área rural de la ciudad con huerto para cultivos",
    ubicacion: " Huerta Mateo, 04, Puerta 455, 13572, Almería",
    habitaciones: 4,
    baños: 2,
    costo: "3.000",
    smoke: true,
    pets: true,
  },
  {
    nombre: "Hermosa Casa Familiar en los suburbios",
    src: "https://media.gettyimages.com/id/848549286/es/foto/sue%C3%B1o-casa-de-lujo-casa-el-%C3%A9xito.jpg?s=612x612&w=0&k=20&c=qv_xBnZ3evZbr4Yyta2aWwF3pWpY2n9kb598Sqwlt90=",
    descripcion:
      "Comoda y amplia casa en sector urbano cercano a variados servicios",
    ubicacion: " Caserio Olivia 05, Puerta 779, 73406",
    habitaciones: 4,
    baños: 2,
    costo: "8.000",
    smoke: true,
    pets: true,
  },
  {
    nombre: "Pequeño Departamento en sector centrico",
    src: "https://media.gettyimages.com/id/1351673196/es/foto/interior-de-la-sala-de-estar-moderna-render-3d.jpg?s=612x612&w=0&k=20&c=NB-aishDtWn6uyD6PiiuxJFvXJ3b5pzZGTeK4NVKWVw=",
    descripcion: "Departamento para pareja o persona individual",
    ubicacion: " Conjunto Germán 6, Puerta 384, 76494",
    habitaciones: 1,
    baños: 1,
    costo: "2.000",
    smoke: false,
    pets: false,
  },
];

const sectionPropiedadesVenta = document.querySelector("#divVenta");

if (sectionPropiedadesVenta) {
  const renderPropiedadesVenta = () => {
    let template = "";
    for (let propVenta of propiedades_venta) {
      let smoke = propVenta.smoke;
      let pets = propVenta.pets;

      template += `

          <div class="col-md-4 mb-4">
            <div class="card">
              <img
                src=${propVenta.src}
                class="card-img-top"
                alt="Imagen del departamento"
              />
              <div class="card-body">
                <h5 class="card-title">
                  ${propVenta.nombre}
                </h5>
                <p class="card-text">
                ${propVenta.descripcion}
                </p>
                <p>
                  <i class="fas fa-map-marker-alt"></i> ${propVenta.ubicacion}
                </p>
                <p>
                  <i class="fas fa-bed"></i> ${propVenta.habitaciones} habitaciones |
                  <i class="fas fa-bath"></i> ${propVenta.baños} Baños
                </p>
                <p><i class="fas fa-dollar-sign"></i> ${propVenta.costo}</p>

                <p class="${smoke ? "text-success" : "text-danger"}">
                  <i class="${smoke ? "fas fa-smoking" : "fas fa-smoking-ban"}"></i> ${smoke ? "Permitido fumar" : "No se permite fumar"}
                </p>
                
                <p class="${pets ? "text-success" : "text-danger"}">
                  <i class="${pets ? "fas fa-paw" : "fa-solid fa-ban"}"></i> ${pets ? "Mascotas permitidas" : "No se permiten mascotas"}
                </p>
                
              </div>
            </div>
          </div>
            `;
    }
    sectionPropiedadesVenta.innerHTML = template;
  };
  renderPropiedadesVenta();
}

// Propiedades en Alquiler
const propiedades_alquiler = [
  {
    nombre: "Apartamento en el centro de la ciudad",
    src: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8YXBhcnRtZW50fGVufDB8MHwwfHx8MA%3D%3D&auto=format&fit=crop&w=700&q=60",
    descripcion:
      "Este apartamento de 2 habitaciones está ubicado en el corazón de la ciudad, cerca de todo.",
    ubicacion: " 123 Main Street, Anytown, CA 91234",
    habitaciones: 2,
    baños: 2,
    costo: "2.000",
    smoke: false,
    pets: true,
  },
  {
    nombre: "Apartamento luminoso con vista al mar",
    src: "https://images.unsplash.com/photo-1669071192880-0a94316e6e09?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80",
    descripcion:
      "Este hermoso apartamento ofrece una vista impresionante al mar",
    ubicacion: " 456 Ocean Avenue, Seaside Town, CA 56789",
    habitaciones: 3,
    baños: 3,
    costo: "2.500",
    smoke: true,
    pets: true,
  },
  {
    nombre: "Condominio moderno en zona residencial",
    src: "https://images.unsplash.com/photo-1567496898669-ee935f5f647a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fGNvbmRvfGVufDB8MHwwfHx8MA%3D%3D&auto=format&fit=crop&w=1000&q=60",
    descripcion:
      "Este elegante condominio moderno está ubicado en una tranquila zona residencial",
    ubicacion: " 123 Main Street, Anytown, CA 91234",
    habitaciones: 2,
    baños: 2,
    costo: "2.200",
    smoke: false,
    pets: false,
  },
  {
    nombre: "Espacioso Departamento en zona comercial",
    src: "https://media.gettyimages.com/id/1199873461/es/foto/nuevo-apartamento-vac%C3%ADo-de-dise%C3%B1o-moderno-para-alquiler.jpg?s=612x612&w=0&k=20&c=qegVKyutmPw7Oaqt8I3nC6KfCKgktxZSAXfIyxm_tGM=",
    descripcion:
      "Departamento ubicado a pasos del centro comercial de la ciudad",
    ubicacion: " Rincón Octavio 3 Puerta 361, Esc. 741",
    habitaciones: 4,
    baños: 2,
    costo: "8.000",
    smoke: true,
    pets: true,
  },
  {
    nombre: "Moderno Departamento en avenida principal",
    src: "https://media.gettyimages.com/id/1357529933/es/foto/imagen-generada-digitalmente-de-una-sala-de-estar-completamente-amueblada.jpg?s=612x612&w=0&k=20&c=DIcK6gunWRPcd2JRhwdKL9fu1v-C2DjrgIrPF-0OwEQ=",
    descripcion: "Comodo y elegante departamento en sector de gran concurrencia",
    ubicacion: " Senda Josefina, 4, Esc. 548, 11974",
    habitaciones: 3,
    baños: 2,
    costo: "10.000",
    smoke: false,
    pets: true,
  },
  {
    nombre: "Departamento de Lujo en importante rascacielos",
    src: "https://media.gettyimages.com/id/1254516548/es/foto/interior-del-hogar.jpg?s=612x612&w=0&k=20&c=ZlniZ-zh89pjUDDI5mos_HxoReghInjlqQMIZ0DcGwU=",
    descripcion:
      "Amplio departamento ubicado en uno de los rascacielos más importantes de la ciudad",
    ubicacion: " Lado Débora Sosa, 9, Puerta 313, 52585",
    habitaciones: 3,
    baños: 2,
    costo: "12.000",
    smoke: true,
    pets: true,
  },
  {
    nombre: "Casa en Condominio Privado",
    src: "https://media.gettyimages.com/id/165581203/es/foto/condominios-con-piscina.jpg?s=612x612&w=0&k=20&c=xEz7JCp7g41Vrraf6Vno9BIlQG1z9aG94jF07vMnMwc=",
    descripcion:
      "Amplia casa con acceso a piscina y quincho en comunidad cerrada",
    ubicacion: " Sector Manuela Velásquez 02, Esc. 567, 81387",
    habitaciones: 4,
    baños: 2,
    costo: "6.000",
    smoke: false,
    pets: false,
  },
  {
    nombre: "Amplia casa en tranquilo barrio",
    src: "https://media.gettyimages.com/id/1269776313/es/foto/casa-suburbana.jpg?s=612x612&w=0&k=20&c=yOBiwMIAZFThHgU21NMXLwKBnd2k64AF7zb7EyKrFXA=",
    descripcion:
      "Comoda y amplia casa en sector urbano dentro de pequeño barrio",
    ubicacion: " Conjunto Ariadna Venegas 7, Esc. 317, 37969",
    habitaciones: 5,
    baños: 2,
    costo: "8.500",
    smoke: true,
    pets: true,
  },
  {
    nombre: "Departamento para estudiante",
    src: "https://media.gettyimages.com/id/1440620214/es/foto/cocina-de-estilo-escandinavo.jpg?s=612x612&w=0&k=20&c=XUHJL7ctpG9Q557YRbvXlr6JMbhem70K4xYbXDAPY7k=",
    descripcion: "Departamento para estudiante a pasos de locomoción colectiva y barrio universitario",
    ubicacion: " Fuente Daniela Solorio 0, Puerta 911",
    habitaciones: 2,
    baños: 1,
    costo: "4.000",
    smoke: false,
    pets: false,
  },
];

const sectionPropiedadesAlquiler = document.querySelector("#divAlquiler");

if (sectionPropiedadesAlquiler) {
  const renderPropiedadesAlquiler = () => {
    let template = "";
    for (let propAlquiler of propiedades_alquiler) {
      let smoke = propAlquiler.smoke;
      let pets = propAlquiler.pets;

      template += `

          <div class="col-md-4 mb-4">
            <div class="card">
              <img
                src=${propAlquiler.src}
                class="card-img-top"
                alt="Imagen del departamento"
              />
              <div class="card-body">
                <h5 class="card-title">
                  ${propAlquiler.nombre}
                </h5>
                <p class="card-text">
                ${propAlquiler.descripcion}
                </p>
                <p>
                  <i class="fas fa-map-marker-alt"></i> ${propAlquiler.ubicacion}
                </p>
                <p>
                  <i class="fas fa-bed"></i> ${propAlquiler.habitaciones} habitaciones |
                  <i class="fas fa-bath"></i> ${propAlquiler.baños} Baños
                </p>
                <p><i class="fas fa-dollar-sign"></i> ${propAlquiler.costo}</p>

                <p class="${smoke ? "text-success" : "text-danger"}">
                  <i class="${smoke ? "fas fa-smoking" : "fas fa-smoking-ban"}"></i> ${smoke ? "Permitido fumar" : "No se permite fumar"}
                </p>
                
                <p class="${pets ? "text-success" : "text-danger"}">
                  <i class="${pets ? "fas fa-paw" : "fa-solid fa-ban"}"></i> ${pets ? "Mascotas permitidas" : "No se permiten mascotas"}
                </p>
                
              </div>
            </div>
          </div>
            `;
    }
    sectionPropiedadesAlquiler.innerHTML = template;
  };
  renderPropiedadesAlquiler();
}
