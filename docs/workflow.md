### Register
1. Post User details
   1. Check mandatory fields
   2. Verify that neither email nor phone number exist.
2. Save it to database "new user" table
3. Send verification code to phone
4. Return User created

### Activate User
1. Post activation code with phone number
   1. User exist or return user_not_found
   2. Verification less than 10min or return code_expired
   3. code match or return wrong_code
2. Move user to user table
3. Return user activated

### Login
1. Post phone/password
   1. User found and password match return token
   2. User found and password is wrong return wrong_password_or_phone
   3. User found and password matched return access_token
   4. User not found in user table?
      1. User found in new user table return user_needs_activation
      2. User not found in new user table return wrong_password_or_phone

### Forgot password
1. Post email/phone to forgot_password
2. check the account exists
3. Check that a reset has not already been requested for that account within the last X minutes
4. Generate a random Token and save it to reset_password_requests table with time, and IP
5. Send it to Email
6. Return instructions for resetting your password have been emailed to the registered email for this account

### Reset Password
1. Post token + new password
2. Update password in user table


## Beneficiary Managments
### Add Beneficiary
### Remove Beneficiary
### Find a Benefiacry
### Get my Benefiacries



- POST /auth/register {data}
- POST /auth/login {email: string, password: string }
- POST /auth/validate {token: string, email: string }
- POST /auth/forgot_password { email: string }
- POST /auth/reset_password { token: string, new_password: string}

User Managment
- GET /users/
- GET /users/{{user_id}}
- PUT /users/{{user_id}}   // Update Data, [suspend/unsuspend (ADMIN/SUPPORT ROLE)]
- PUT /users/{{user_id}}/reset_password  // reset password (ADMIN/SUPPORT ROLE)


Profile
- GET /me/
- PUT /me  // Update Data
- PUT /me/reset_password  // Update Data


- GET /users/{{user_id}}/beneficiaries // user_id match logged user if not the logged user is the gardian of user_id
- GET /users/{{user_id}}/beneficiaries/{{beneficiary_id}} // user_id match logged user if not the logged user is the gardian of user_id

- GET /me/beneficiaries
- POST /me/beneficiaries // add a beneficiary
- GET /me/beneficiaries/{{beneficiary_id}}
- DELETE /me/beneficiaries/{{beneficiary_id}}  // delete a beneficiary