const verifyRoles = (...roles: string[]) => {
    return (req: any, res: any, next: any) => {
        if (!req?.roles) return res.sendStatus(401);
        const rolesArray = [...roles];
        console.log(rolesArray)
        console.log(req.roles);
        const result = req.roles.map((role: string) => rolesArray.includes(role)).find((val: boolean) => val === true);
        if (!result) return res.sendStatus(401);
        next();
    }
}

export default verifyRoles;