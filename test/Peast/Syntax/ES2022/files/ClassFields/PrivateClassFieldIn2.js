class test {
    #field;
    is(obj) {
        return typeof obj === "object" && #field in obj;
    }
    compare(a, b) {
        return #field in a === #field in b;
    }
}