const mysqlpool = require('../db');

class authUser {
    
// nodeJs_authenticator\auth-backend\models\user.js
async signup(userDetails) {
        const { name, email, password } = userDetails;

        try {
            const hashedPassword = '9ihsefiujs'; // Placeholder for hashed password
            const query = 'INSERT INTO users (name, email, password) VALUES (?, ?, ?    )';
            const values = [name, email, hashedPassword];   
            const result = await mysqlpool.query(query, values);
            return result;
        } catch (error) {
            console.error('Error saving user:', error);
            throw error; // Propagate the error to the controller
        }
}

async login(data) {
    const { email, password } = data;

    try {
        const query = 'SELECT * FROM users WHERE email = ?';
        const values = [email];
        const result = await mysqlpool.query(query, values);

        if (result[0].length === 0) {
            throw new Error('User not found');
        }

        const user = result[0][0];
        // Here you would typically compare the hashed password
        // const isMatch = await bcrypt.compare(password, user.password);
        // if (!isMatch) {
        //     throw new Error('Invalid credentials');
        // }

        return user;
    } catch (error) {
        console.error('Error logging in:', error);
        throw error; // Propagate the error to the controller
    }
}
}

module.exports = new authUser();