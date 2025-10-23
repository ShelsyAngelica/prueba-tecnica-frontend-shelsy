<template>
    <section class="container-ap">
        <div class="div-ap">
        <h1 class="title-text-ap">Listado <span class="span-text-ap">citas</span></h1>

        <button class="btn btn-primary mb-3" @click="resetForm()" data-bs-toggle="modal" data-bs-target="#modalAppointment">
            Agregar Nueva Cita
        </button>

        <button class="btn btn-primary mb-3" @click="listAppointments()">
            Listar citas
        </button>

        <table class="table table-striped p-5">
            <thead>
                <tr>
                <th scope="col">#</th>
                <th scope="col">Cliente</th>
                <th scope="col">Barbero</th>
                <th scope="col">Fecha de la cita</th>
                <!-- <th scope="col">Servicios</th> -->
                <th scope="col">Total</th>
                <th>Acciones</th>
                </tr>
            </thead>
        <tbody>
                <tr v-for="appointment, index in appointments" :key="appointment.id">
                    <!-- <th">ooo</th> -->
                    <td>{{ index + 1 }}</td>
                    <td>{{ appointment.client?.name }}</td>
                    <td>{{ appointment.barber?.name }}</td>
                    <td>{{ appointment.appointment_date }}</td>
                    <td>{{ appointment.total }}</td>
                    <td> 
                        <button class="btn-edit-appointment" @click="seteditAppointment(appointment)" data-bs-toggle="modal" data-bs-target="#modalAppointment">
                            Editar
                        </button>
                        <button class="btn-delete-appointment" @click="deleteAppointment(appointment.id)"> 
                            Eliminar
                        </button>
                    </td>
                </tr>
            </tbody>
        </table>  

        </div>

         <!-- Modal para  edición y creación de citas -->
         <div class="modal fade font-family-modal" id="modalAppointment" tabindex="-1" aria-labelledby="exampleModalLabel" aria-hidden="true" @hidden.prevent="resetForm()">
        <div class="modal-dialog">
            <div class="modal-content">
            <div class="modal-header">
                <h1 class="modal-title fs-5" id="exampleModalLabel">{{isEditing ? 'Editar Cita' : 'Ingrese los datos de la nueva cita' }}</h1>
                <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
            </div>
            <div class="modal-body">
                <form>
                <div class="mb-3">
                    <label for="recipient-name" class="col-form-label">Cliente:</label>
                    <select class="form-select" aria-label="Disabled select example" v-model="appointment.person_id" required>
                        <option selected>Seleccione un cliente</option>
                        <option v-for="person in people" :key="person.id" :value="person.id">
                            {{ person.name }} 
                        </option>
                    </select>
                </div>

                <div class="mb-3">
                    <label for="recipient-name" class="col-form-label">Barbero:</label>
                    <select class="form-select" aria-label="Disabled select example" v-model="appointment.barber_id" required>
                        <option selected>Seleccione un barbero</option>
                        <option v-for="barber in barbers" :key="barber.id" :value="barber.id">
                            {{ barber.name }} 
                        </option>
                    </select>
                </div>

                <div class="mb-3">
                    <label for="recipient-name" class="col-form-label">Servicios:</label>
                    <select  class="form-select" multiple  aria-label="Disabled select example" v-model="appointment.services" required>
                        <option disabled>Seleccione un servicio</option>
                        <option v-for="service in services" :key="service.id" :value="service.id" >
                            
                            {{ service.name }} 
                        </option>
                    </select>
                </div>
                <div class="mb-3">
                    <label for="recipient-name" class="col-form-label">Fecha de la cita:</label>
                    <input 
                        type="datetime-local" 
                        class="form-control" 
                        id="recipient-name" 
                        v-model="appointment.appointment_date" 
                        placeholder="Fecha de la cita" 
                        required>
                </div>
            </form>
            </div>
            <div class="modal-footer">
                <button type="button" class="btn-close-appointment" data-bs-dismiss="modal">Cerrar</button>
                <button @click="submitAppointment()" type="button" class=" btn-primary" data-bs-dismiss="modal">{{isEditing ? 'Actualizar' : 'Crear' }}</button>
            </div>
            </div>
        </div>
        </div>

    </section>
</template>

<script>
import axios from 'axios';

export default {
    name: 'Appointment',
    data() {
        return {
            appointments: [],
            services: [],
            isEditing: false,
            appointment: {
                id: null,
                person_id: null,
                barber_id: null,
                appointment_date: null,
                total: null,
                services: [],
                service_id: null,
            },
            barbers: [],
            people: [],
        }
    },
    mounted() {
        this.listAppointments();
        this.listServices();
        this.listBarbers();
        this.listClients();
    },
    methods: {
        //lista las citas
        listAppointments(){
            axios.get('http://localhost:8000/api/appointment')
            .then(response => {
                this.appointments = response.data.data;
            })
            .catch(error => {
                console.log(error);
            });
        },
        //lista los servicios
        listServices(){
            axios.get('http://localhost:8000/api/service')
            .then(response => {
                this.services = response.data.data;
            })
            .catch(error => {
                console.log('Error al obtener servicios:', error);
            });
        },
        //setea los datos de la cita para editar
        seteditAppointment(appointment){
            this.isEditing = true;
            this.appointment = {
                id: appointment.id,
                person_id: appointment.person_id,
                barber_id: appointment.barber_id,
                appointment_date: appointment.appointment_date,
                total: appointment.total,
                service_id: appointment.service_id,
                services: appointment.services.map(s => s.id),
            };
        },
        //verifica si es edicion o creacion y llama a la funcion correspondiente
        submitAppointment(){
            if(this.isEditing){
                this.updateAppointment();
            }else{
                this.createAppointment();
            }
        },
        //limpiar el formulario
        resetForm(){
            this.isEditing = false;
            this.appointment = {
                id: null,
                person_id: null,
                barber_id: null,
                appointment_date: null,
                total: null,
                service_id: null,
                services: [],
            };
        },
        //actualiza la cita
        updateAppointment(){
            axios.put(`http://localhost:8000/api/appointment/${this.appointment.id}`, this.appointment)
            .then(response => {
                this.listAppointments();
            })
            .catch(error => {
                console.log(error);
            });
        },
        //crea la cita
        createAppointment(){
            axios.post('http://localhost:8000/api/appointment', this.appointment)
            .then(response => {
                this.listAppointments();
            })
            .catch(error => {
                console.log(error);
            });
        },
        //lista los barberos
        listBarbers(){
            axios.get('http://localhost:8000/api/people?position_id=1')
            .then(response => {
                this.barbers = response.data.data;
            })
            .catch(error => {
                console.log(error);
            });
        },
        //lista los clientes
        listClients(){
            axios.get('http://localhost:8000/api/people?position_id=2')
            .then(response => {
                this.people = response.data.data;
            })
            .catch(error => {
                console.log(error);
            });
        },
        //agrega el servicio a la cita
        //recibe el id del servicio y lo agrega al array de servicios
        addService(){
            console.log(this.appointment.service_id);
            this.appointment.services.push(this.appointment.service_id);
            this.appointment.service_id = null;
        },
        //elimina la cita
        deleteAppointment(id){
            axios.delete(`http://localhost:8000/api/appointment/${id}`)
            .then(response => {
                this.listAppointments();
            })
            .catch(error => {
                console.log(error);
            });
        }
    }
}
</script>

<style scoped>

.container-ap{
    background-color: rgb(190, 147, 183);
    min-height: 90vh;
    font-family: "Quicksand", sans-serif;
    padding: 90px 15px 10px 15px;
}

.title-text-ap .span-text-ap{
    font-size: 38px;
}

.div-ap{
    display: flex;
    flex-direction: column;
    align-items: center;
}

.title-text-ap{
    color: white;
    font-size: 38px;
}

.span-text-ap{
    color: #93BEA9;
}

.btn-primary {
    background-color: #93BEA9;
    border-color: #93BEA9;
    color: white;
    padding: 10px 20px;
    border-radius: 20px;
}

.btn-primary:hover {
    background-color: #7da896;
    border-color: #7da896;
}

.btn-edit-appointment{
    border: none;
    background-color: #93BEA9;
    color: white;
    border-radius: 20px;
    height:  20px;
    font-size: 12px;
    margin-right: 10px;
    width: 50px;
}

.btn-delete-appointment{
    border: none;
    background-color: #dc3545;
    color: white;
    border-radius: 20px;
    height:  20px;
    font-size: 12px;
    width: 60px;
}

.btn-close-appointment{
    border: 2px solid   #93BEA9;
    color:  #93BEA9;
    padding: 10px 20px;
    border-radius: 20px;
}



</style>