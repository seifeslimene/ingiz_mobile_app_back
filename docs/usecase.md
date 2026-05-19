Main Test case: (KO) ==> OK
- Create a new user
- Validate new user
- Log to the new user 
========== KO ==> OK
- Create a new user
- Log to the new user ( need validation )
========== OK 
- Create a new user
- Create another user with same email
=> (Account already exists, do validation)
========== OK
- Create a new user with using an email associated with a valide account
- (Cannot create user, account already exist)

todo
    // "build:prod": "tsc -p tsconfig.build.json && tscpaths -p tsconfig.build.json -s ./src -o ./dist",

    response.data  {
  applicationId: 2205151000143264,
  applicationStatus: 'APST0007',
  errors: [],
  accountList: [ { accountNumber: '88880050740', currency: '818' } ]
}