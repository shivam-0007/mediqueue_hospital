// Mock In-Memory Database for development
class MockDatabase {
  constructor() {
    this.users = [];
    this.patients = [];
    this.tokens = [];
    this.connected = false;
  }

  async connect() {
    this.connected = true;
    console.log("✅ Mock Database Connected Successfully!");
  }

  // User operations
  async createUser(userData) {
    const user = { _id: Date.now().toString(), ...userData, createdAt: new Date() };
    this.users.push(user);
    return user;
  }

  async findUserByEmail(email) {
    return this.users.find(u => u.email === email);
  }

  async findUserById(id) {
    return this.users.find(u => u._id === id);
  }

  async getAllUsers() {
    return this.users;
  }

  async updateUser(id, updates) {
    const user = this.users.find(u => u._id === id);
    if (user) {
      Object.assign(user, updates);
      return user;
    }
    return null;
  }

  // Patient operations
  async createPatient(patientData) {
    const patient = { _id: Date.now().toString(), ...patientData, createdAt: new Date() };
    this.patients.push(patient);
    return patient;
  }

  async findPatientById(id) {
    return this.patients.find(p => p._id === id);
  }

  async findPatientsByDept(dept) {
    return this.patients.filter(p => p.department === dept);
  }

  async getAllPatients() {
    return this.patients;
  }

  async updatePatient(id, updates) {
    const patient = this.patients.find(p => p._id === id);
    if (patient) {
      Object.assign(patient, updates);
      return patient;
    }
    return null;
  }

  async deletePatient(id) {
    const index = this.patients.findIndex(p => p._id === id);
    if (index > -1) {
      this.patients.splice(index, 1);
      return true;
    }
    return false;
  }

  // Token operations
  async createToken(tokenData) {
    const token = { _id: Date.now().toString(), ...tokenData, createdAt: new Date() };
    this.tokens.push(token);
    return token;
  }

  async findToken(tokenData) {
    return this.tokens.find(t => t.userId === tokenData.userId && t.token === tokenData.token);
  }

  async deleteToken(id) {
    const index = this.tokens.findIndex(t => t._id === id);
    if (index > -1) {
      this.tokens.splice(index, 1);
      return true;
    }
    return false;
  }
}

const mockDB = new MockDatabase();

module.exports = mockDB;
