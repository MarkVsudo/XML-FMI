function createXMLDocument() {
    const documentImplementation = document.implementation;
    const doc = documentImplementation.createDocument(null, null);

    // Вместо коментар генерирайте валиден XML документ
    const comment = doc.createComment('Това е XML коментар');
    doc.appendChild(comment);

    return doc;
}
