// script.js
const PRONTO_RED = '#E31E24';
const PRONTO_GREEN = '#00A651';

let data = {
    typeOfVal: 'Retail',
    date: new Date().toLocaleDateString('en-GB'),
    reportRequestedBy: 'EQUITAS SMALL FINANCE BANK',
    branch: '',
    inspectionDate: new Date().toLocaleDateString('en-GB'),
    refNo: '',
    inspectionLocation: '',
    regnNo: '',
    registeredOwner: '',
    applicantName: '',
    vehicleCategory: 'COMMERCIAL VEHICLE',
    make: '',
    model: '',
    chassisNo: '',
    engineNo: '',
    yearOfMfg: '',
    registrationDate: '',
    classOfVehicle: 'GOODS CARRIAGE - HMV',
    bodyType: '',
    ownerSrNo: '1',
    rcValidity: '',
    hypothecation: '',
    valuationPrice: '',
    fuelType: 'DIESEL',
    transmission: 'MANUAL',
    odoMeter: '',
    colour: '',
    permitNo: '',
    permitValidUpTo: '',
    policyNo: '',
    insuranceValidUpTo: '',
    idv: '',
    fitnessValidUpTo: '',
    taxValidUpTo: '',
    chassisPunch: 'ORIGINAL',
    overallRating: 'GOOD',
    valuationAmount: '',
    remarks: 'VEHICLE IS IN GOOD RUNNING CONDITION.',
    videoLink: '',
    videoVisible: true,
    mainPhoto: '',
    chassisPhoto: '',
    stencilTrace: '',
    gridPhotos: [''], // Start with one empty photo field
    systemChecks: {
        'ENGINE CONDITION': 'GOOD',
        'CHASSIS CONDITION': 'GOOD',
        'CABIN ASSY': 'GOOD',
        'BODY ASSY': 'GOOD',
        'CABIN INTERIOR ASSY': 'GOOD',
        'LOAD BODY ASSY': 'GOOD',
        'STEERING SYSTEM': 'GOOD',
        'BRAKE SYSTEM': 'GOOD',
        'ELECTRICAL SYSTEM': 'GOOD',
        'SUSPENSION SYSTEM': 'GOOD',
        'FUEL SYSTEM': 'GOOD',
        'TYRE CONDITION': 'GOOD',
        'GEARBOX ASSY': 'GOOD',
        'CLUTCH SYSTEM': 'GOOD',
        'DIFFERENTIAL ASSY': 'GOOD',
        'RADIATOR': 'GOOD',
        'INTER COOLER': 'GOOD',
        'ALL HOSE PIPES': 'GOOD',
        'FRONT & REAR BRAKES': 'GOOD',
        'PARKING BRAKE': 'GOOD',
        'STEERING WHEEL': 'GOOD',
        'STEERING HANDLE': 'GOOD',
        'STEERING COLUMN': 'GOOD',
        'STEERING BOX': 'GOOD',
        'STEERING LINKAGES': 'GOOD',
        'CABIN': 'GOOD',
        'FRONT PANEL': 'GOOD',
        'FR GLAS FRAME': 'GOOD',
        'BONNET ASSY': 'GOOD',
        'BUMPERS': 'GOOD',
        'SIDE FENDERS': 'GOOD',
        'DASHBOARD': 'GOOD',
        'DASH BOARD': 'GOOD',
        'DOORS': 'GOOD',
        'ALL GLASSES': 'GOOD',
        'SEATS': 'GOOD',
        'SEATS & MATS': 'GOOD',
        'INTERIOR TRIMS': 'GOOD',
        'RIGHT SIDE GATE': 'GOOD',
        'LEFT SIDE GATE': 'GOOD',
        'TAIL GATE': 'GOOD',
        'LOAD FLOOR': 'GOOD',
        'LIGHTS': 'GOOD',
        'BATTERY': 'GOOD',
        'WIRING ASSY': 'GOOD',
        'SWITCHES': 'GOOD',
        'FRONT': 'GOOD',
        'REAR': 'GOOD',
        'AXLES': 'GOOD',
        'AIR CONDITIONER': 'GOOD',
        'AUDIO': 'GOOD',
        'UPHOLESHTRY': 'GOOD',
        'UPHOLSTRY': 'GOOD',
        'AIR BAGS': 'GOOD',
        'REAR GUARD': 'GOOD',
        'PULL START LEVER': 'GOOD',
        'PAINT WORK': 'GOOD'
    }
};

let isGenerating = false;
let zoom = 1;

// Initialize Lucide icons
function initIcons() {
    lucide.createIcons();
}

// Render the entire app
function render() {
    const container = document.getElementById('report-container');
    container.innerHTML = '';
    
    // Page 1
    container.appendChild(createPage1());
    // Page 2
    container.appendChild(createPage2());
    
    // Dynamic Photo Pages
    const photosPerPage = 6;
    for (let i = 0; i < data.gridPhotos.length; i += photosPerPage) {
        const pagePhotos = data.gridPhotos.slice(i, i + photosPerPage);
        container.appendChild(createPhotoPage(pagePhotos, i));
    }

    initIcons();
    updateZoom();
}

function createPage1() {
    const page = document.createElement('div');
    page.className = 'page-break bg-white';
    page.innerHTML = `
        ${getPageHeader()}
        <div class="grid grid-cols-2 border border-gray-300 mb-1">
            ${createEditableCell('TYPE OF VAL', data.typeOfVal, 'typeOfVal', { isHeader: true, options: ['Retail', 'Repo'] })}
            ${createEditableCell('DATE', data.date, 'date', { isHeader: true, isDate: true })}
            ${createEditableCell('REPORT REQUESTED BY', data.reportRequestedBy, 'reportRequestedBy', { isHeader: true, options: ['EQUITAS SMALL FINANCE BANK', 'VERITAS FINANCE PRIVATE LTD', '-ICICI BANK LTD', '-HDFC BANK LTD'] })}
            ${createEditableCell('BRANCH', data.branch, 'branch', { isHeader: true })}
            ${createEditableCell('INSPECTION DATE', data.inspectionDate, 'inspectionDate', { isHeader: true, isDate: true })}
            ${createEditableCell('REF NO', data.refNo, 'refNo', { isHeader: true })}
            ${createEditableCell('INSPECTION LOCATION', data.inspectionLocation, 'inspectionLocation', { isHeader: true })}
            ${createEditableCell('REGN NO', data.regnNo, 'regnNo', { isHeader: true })}
        </div>
        <div class="grid grid-cols-12 gap-2 mb-1">
            <div class="col-span-6 border border-gray-300">
                ${createEditableCell('REGISTERED OWNER', data.registeredOwner, 'registeredOwner')}
                ${createEditableCell('APPLICANT NAME', data.applicantName, 'applicantName')}
                ${createEditableCell('VEHICLE CATEGORY', data.vehicleCategory, 'vehicleCategory', { options: ['COMMERCIAL VEHICLE', 'TWO WHEELER', 'FOUR WHEELER', 'MOTOR CAR', 'MOTOR CAB / MAXI CAB', 'AUTO RICKSHAW', 'E RIKSHAW', '3W AUTO PASSENGER', '3W AUTO GOODS CARRIAGE', 'EDUCATION INSTITUTE BUS', 'CONSTRUCTION EQUIPMENT', 'MISCELLANIOUS VEHICLE', 'TRACTOR & TRAILOR'] })}
                ${createEditableCell('MAKE', data.make, 'make')}
                ${createEditableCell('MODEL', data.model, 'model')}
                ${createEditableCell('CHASSIS NO', data.chassisNo, 'chassisNo')}
                ${createEditableCell('ENGINE NO', data.engineNo, 'engineNo')}
                ${createEditableCell('YEAR OF MFG', data.yearOfMfg, 'yearOfMfg')}
                ${createEditableCell('REGISTRATION DATE', data.registrationDate, 'registrationDate', { isDate: true })}
                ${createEditableCell('CLASS OF VEHICLE', data.classOfVehicle, 'classOfVehicle', { options: ['GOODS CARRIAGE - HMV', 'GOODS CARRIAGE - LMV', 'GOODS CARRIAGE - MMV', 'ARTICULATED VEHICLES', 'HEAVY PASSENGER VEHICLE', 'MEDIUM PASSENGER VEHICLE', 'LIGHT PASSENGER VEHICLE', 'E RIKSHAW', 'AUTO RIKSHAW', 'MOTOR CYCLE WITH GEAR', 'SCOOTER', 'TWO WHEELER', 'THREE WHEELER', 'EDUCATION INSTITUTE BUS', 'MAXI CAB', 'MOTOR CAB', '3W AUTO GOODS CARRIAGE', 'HEAVY GOODS VEHICLE', 'PRIVATE CAR', '3W AUTO PASSENGER'] })}
                ${createEditableCell('BODY TYPE', data.bodyType, 'bodyType')}
                ${createEditableCell('OWNER SR NO', data.ownerSrNo, 'ownerSrNo')}
                ${createEditableCell('RC VALIDITY', data.rcValidity, 'rcValidity', { isDate: true })}
                ${createEditableCell('HYPOTHECATION', data.hypothecation, 'hypothecation')}
            </div>
            <div class="col-span-6 flex flex-col relative group">
                <div class="photo-upload-box border border-[#4F81BD] h-[364px]" onclick="triggerUpload('mainPhoto')">
                    ${data.mainPhoto ? `<img src="${data.mainPhoto}" referrerPolicy="no-referrer">` : `<div class="photo-upload-label">Main Vehicle Photo</div>`}
                    <input type="file" id="mainPhoto-input" class="hidden" onchange="handleFileSelect(event, 'mainPhoto')">
                </div>
                <div class="bg-white text-[#E31E24] text-center font-bold h-6 flex items-center justify-center mt-1 border border-[#4F81BD] text-[11px]">
                    <input type="text" value="${data.model || ''} - ${data.yearOfMfg || ''}" onchange="updateField('vehicleDisplayName', this.value)" class="w-full bg-transparent text-center border-none outline-none focus:ring-0 p-0 font-bold text-[#E31E24] h-full flex items-center justify-center">
                </div>
            </div>
        </div>
        <div class="grid grid-cols-12 gap-2 mb-1">
            <div class="col-span-4 border-2 border-[#00A651] p-2 flex flex-col items-center justify-center rounded-[1px] relative">
                <div class="text-[#00A651] font-bold text-[14px] flex items-center gap-2 uppercase">
                    <i data-lucide="banknote" class="w-4 h-4"></i>
                    <span>VALUATION PRICE</span>
                </div>
                <div class="text-[#00A651] font-bold text-xl flex items-center justify-center mt-1">
                    <span>RS.</span>
                    <div contenteditable="true" onblur="updateField('valuationPrice', this.innerText)" class="bg-transparent border-none outline-none w-32 text-center text-[#00A651] font-bold h-full flex items-center justify-center">
                        ${data.valuationPrice}
                    </div>
                </div>
            </div>
            <div class="col-span-8 grid grid-cols-4 gap-2">
                ${createStatBox('FUEL', data.fuelType, 'fuelType', 'fuel')}
                ${createStatBox('TRANSMISSION', data.transmission, 'transmission', 'settings-2')}
                ${createStatBox('ODO METER', data.odoMeter, 'odoMeter', 'gauge')}
                ${createStatBox('COLOUR', data.colour, 'colour', 'palette')}
            </div>
        </div>
        <div class="mb-1">
            <div class="bg-orange-200 text-white text-center font-bold h-6 flex items-center justify-center text-[11px] uppercase tracking-widest mb-1">
                <span>DOCUMENT DETAILS</span>
            </div>
            <div class="grid grid-cols-2 gap-2">
                <div class="border border-gray-300">
                    ${createSectionHeader('PERMIT')}
                    ${createEditableCell('PERMIT NO', data.permitNo, 'permitNo')}
                    ${createEditableCell('PERMIT VALID UP TO', data.permitValidUpTo, 'permitValidUpTo', { isDate: true })}
                </div>
                <div class="border border-gray-300">
                    ${createSectionHeader('INSURANCE')}
                    ${createEditableCell('POLICY NO', data.policyNo, 'policyNo')}
                    ${createEditableCell('VALID UP TO', data.insuranceValidUpTo, 'insuranceValidUpTo', { isDate: true })}
                    ${createEditableCell('IDV', data.idv, 'idv')}
                </div>
                <div class="border border-gray-300">
                    ${createSectionHeader('FITNESS')}
                    ${createEditableCell('FITNESS VALID UP TO', data.fitnessValidUpTo, 'fitnessValidUpTo', { isDate: true })}
                </div>
                <div class="border border-gray-300 flex flex-col">
                    ${createSectionHeader('TAX')}
                    ${createEditableCell('VALID UP TO', data.taxValidUpTo, 'taxValidUpTo', { isDate: true })}
                    ${data.videoVisible ? `
                    <div class="mt-auto p-1 flex justify-end">
                        <a id="video-btn-page1" 
                           href="${data.videoLink ? (data.videoLink.startsWith('http') ? data.videoLink : 'https://' + data.videoLink) : '#'}" 
                           target="_blank"
                           class="text-[8px] px-2 py-0.5 rounded-full flex items-center gap-1 font-bold border ${data.videoLink ? 'bg-[#E8F0FE] text-[#1A73E8] border-[#1A73E8]' : 'bg-gray-100 text-gray-400 border-gray-300'}"
                        >
                            <i data-lucide="video" class="w-2 h-2"></i>
                            ${data.videoLink ? 'VIEW VIDEO' : 'NO VIDEO LINK'}
                        </a>
                    </div>
                    ` : ''}
                </div>
            </div>
        </div>
        <div class="grid grid-cols-12 gap-x-4 mb-1">
            <div class="col-span-8">
                <div class="grid grid-cols-12 gap-y-1 mb-1">
                    <div class="col-span-6 bg-[#E37222] text-white font-bold text-[11px] h-5 flex items-center justify-center rounded-[1px]">CHASSIS PUNCH</div>
                    <div class="col-span-6 pl-4 h-5 flex items-center">
                        <div contenteditable="true" onblur="updateField('chassisPunch', this.innerText)" class="text-[#E37222] font-bold text-[11px] bg-transparent border-none outline-none w-full h-full flex items-center">
                            ${data.chassisPunch}
                        </div>
                    </div>
                    <div class="col-span-6 bg-[#FFC000] text-white font-bold text-[11px] h-5 flex items-center justify-center rounded-[1px]">OVERALL RATING</div>
                    <div class="col-span-6 pl-4 h-5 flex items-center">
                        <div contenteditable="true" onblur="updateField('overallRating', this.innerText)" class="text-[#FFC000] font-bold text-[11px] bg-transparent border-none outline-none w-full h-full flex items-center">
                            ${data.overallRating}
                        </div>
                    </div>
                    <div class="col-span-6 bg-[#00A651] text-white font-bold text-[11px] h-5 flex items-center justify-center rounded-[1px]">VALUATION AMOUNT</div>
                    <div class="col-span-6 pl-4 flex items-center text-[#00A651] font-bold text-[11px] h-5">
                        <span class="mr-1">RS.</span>
                        <div contenteditable="true" onblur="updateField('valuationAmount', this.innerText)" class="text-inherit bg-transparent border-none outline-none w-full h-full flex items-center">
                            ${data.valuationAmount}
                        </div>
                    </div>
                </div>
                <div class="border border-gray-300 p-1 h-10 rounded-[1px]">
                    <div class="text-[8px] font-bold text-gray-400 mb-0">REMARKS :</div>
                    <textarea onchange="updateField('remarks', this.value)" class="w-full h-6 text-[10px] border-none outline-none resize-none bg-transparent leading-tight">${data.remarks}</textarea>
                </div>
            </div>
            <div class="col-span-4 flex flex-col items-start justify-start">
                ${getStampAndSignature()}
            </div>
        </div>
        <div class="text-center font-bold text-[11px] border-y border-gray-200 h-6 flex items-center justify-center mb-1">
            <span>THIS REPORT IS ISSUED WITHOUT PREJUDICE</span>
        </div>
        ${getPageFooter()}
    `;
    return page;
}

function createPage2() {
    const page = document.createElement('div');
    page.className = 'page-break bg-white';
    const ratingOptions = ['GOOD', 'AVERAGE', 'BAD', 'NO', 'POOR', 'DAMAGED', 'NA', 'SATISFACTORY'];
    
    const isCommOrBus = data.vehicleCategory === 'COMMERCIAL VEHICLE' || (data.vehicleCategory && data.vehicleCategory.includes('BUS'));
    const isFourWheeler = data.vehicleCategory === 'FOUR WHEELER' || data.vehicleCategory === 'MOTOR CAR' || data.vehicleCategory === 'MOTOR CAB / MAXI CAB';
    const isThreeWheeler = ['AUTO RICKSHAW', 'E RIKSHAW', '3W AUTO PASSENGER', '3W AUTO GOODS CARRIAGE'].includes(data.vehicleCategory);

    let basicSystems = ['ENGINE CONDITION', 'CHASSIS CONDITION', 'CABIN ASSY', 'LOAD BODY ASSY', 'BRAKE SYSTEM', 'ELECTRICAL SYSTEM', 'SUSPENSION SYSTEM', 'FUEL SYSTEM', 'TYRE CONDITION'];
    
    if (isCommOrBus || isThreeWheeler) {
        basicSystems = ['ENGINE CONDITION', 'CHASSIS CONDITION', 'CABIN ASSY', 'LOAD BODY ASSY', 'STEERING SYSTEM', 'BRAKE SYSTEM', 'ELECTRICAL SYSTEM', 'SUSPENSION SYSTEM', 'FUEL SYSTEM', 'TYRE CONDITION'];
    } else if (isFourWheeler) {
        basicSystems = ['ENGINE CONDITION', 'CHASSIS CONDITION', 'BODY ASSY', 'CABIN INTERIOR ASSY', 'STEERING SYSTEM', 'BRAKE SYSTEM', 'ELECTRICAL SYSTEM', 'SUSPENSION SYSTEM', 'FUEL SYSTEM', 'TYRE CONDITION'];
    }

    page.innerHTML = `
        ${getPageHeader()}
        <div class="grid grid-cols-2 gap-x-8 mb-2">
            <div class="space-y-4">
                <div class="border border-gray-300">
                    ${createSectionHeader('BASIC SYSTEMS')}
                    ${basicSystems.map(key => createEditableCell(key, data.systemChecks[key], `systemChecks.${key}`, { options: ratingOptions })).join('')}
                </div>
                <div class="border border-gray-300">
                    ${createSectionHeader('TRANSMISSION SYSTEM')}
                    ${['GEARBOX ASSY', 'CLUTCH SYSTEM', 'DIFFERENTIAL ASSY'].map(key => createEditableCell(key, data.systemChecks[key], `systemChecks.${key}`, { options: ratingOptions })).join('')}
                </div>
                <div class="border border-gray-300">
                    ${isThreeWheeler ? createSectionHeader('COOLING & BRAKE SYSTEM') : createSectionHeader('COOLING SYSTEM')}
                    ${(isThreeWheeler ? ['RADIATOR', 'FRONT & REAR BRAKES', 'PARKING BRAKE'] : ['RADIATOR', 'INTER COOLER', 'ALL HOSE PIPES']).map(key => createEditableCell(key, data.systemChecks[key], `systemChecks.${key}`, { options: ratingOptions })).join('')}
                </div>
                ${isThreeWheeler ? `
                <div class="border border-gray-300">
                    ${createSectionHeader('ELECTRICAL SYSTEM')}
                    ${['WIRING ASSY', 'BATTERY', 'LIGHTS', 'SWITCHES'].map(key => createEditableCell(key, data.systemChecks[key], `systemChecks.${key}`, { options: ratingOptions })).join('')}
                </div>
                ` : `
                <div class="border border-gray-300">
                    ${createSectionHeader('STEERING SYSTEM')}
                    ${['STEERING WHEEL', 'STEERING COLUMN', 'STEERING BOX', 'STEERING LINKAGES'].map(key => createEditableCell(key, data.systemChecks[key], `systemChecks.${key}`, { options: ratingOptions })).join('')}
                </div>
                `}
            </div>
            <div class="space-y-4">
                ${isFourWheeler ? `
                <div class="border border-gray-300">
                    ${createSectionHeader('EXTERIOR')}
                    ${['BONNET ASSY', 'BUMPERS', 'DOORS', 'ALL GLASSES', 'SIDE FENDERS'].map(key => createEditableCell(key, data.systemChecks[key], `systemChecks.${key}`, { options: ratingOptions })).join('')}
                </div>
                <div class="border border-gray-300">
                    ${createSectionHeader('INTERIOR')}
                    ${['DASH BOARD', 'SEATS & MATS', 'UPHOLSTRY', 'INTERIOR TRIMS'].map(key => createEditableCell(key, data.systemChecks[key], `systemChecks.${key}`, { options: ratingOptions })).join('')}
                </div>
                ` : isThreeWheeler ? `
                <div class="border border-gray-300">
                    ${createSectionHeader('CABIN')}
                    ${['FRONT PANEL', 'FR GLAS FRAME', 'DASH BOARD', 'SEATS & MATS', 'UPHOLESHTRY'].map(key => createEditableCell(key, data.systemChecks[key], `systemChecks.${key}`, { options: ratingOptions })).join('')}
                </div>
                <div class="border border-gray-300">
                    ${createSectionHeader('LOAD BODY')}
                    ${['RIGHT SIDE GATE', 'LEFT SIDE GATE', 'TAIL GATE', 'LOAD FLOOR'].map(key => createEditableCell(key, data.systemChecks[key], `systemChecks.${key}`, { options: ratingOptions })).join('')}
                </div>
                ` : `
                <div class="border border-gray-300">
                    ${createSectionHeader('CABIN')}
                    ${['CABIN', 'DASHBOARD', 'DOORS', 'ALL GLASSES', 'SEATS'].map(key => createEditableCell(key, data.systemChecks[key], `systemChecks.${key}`, { options: ratingOptions })).join('')}
                </div>
                <div class="border border-gray-300">
                    ${createSectionHeader('LOAD BODY')}
                    ${['RIGHT SIDE GATE', 'LEFT SIDE GATE', 'TAIL GATE', 'LOAD FLOOR'].map(key => createEditableCell(key, data.systemChecks[key], `systemChecks.${key}`, { options: ratingOptions })).join('')}
                </div>
                `}
                
                ${isThreeWheeler ? `
                <div class="border border-gray-300">
                    ${createSectionHeader('STEERING SYSTEM')}
                    ${['STEERING HANDLE', 'STEERING COLUMN', 'STEERING LINKAGES'].map(key => createEditableCell(key, data.systemChecks[key], `systemChecks.${key}`, { options: ratingOptions })).join('')}
                </div>
                ` : `
                <div class="border border-gray-300">
                    ${(isCommOrBus || isFourWheeler) ? createSectionHeader('ELECTRICAL SYSTEM') : createSectionHeader('ELECTRICAL & SUSPENSION')}
                    ${((isCommOrBus || isFourWheeler) ? ['LIGHTS', 'BATTERY', 'WIRING ASSY'] : ['LIGHTS', 'BATTERY', 'WIRING ASSY', 'FRONT', 'REAR', 'AXLES']).map(key => createEditableCell(key, data.systemChecks[key], `systemChecks.${key}`, { options: ratingOptions })).join('')}
                </div>
                `}

                ${(isCommOrBus || isFourWheeler || isThreeWheeler) ? `
                <div class="border border-gray-300">
                    ${createSectionHeader('SUSPENSION SYSTEM')}
                    ${['FRONT', 'REAR', 'AXLES'].map(key => createEditableCell(key, data.systemChecks[key], `systemChecks.${key}`, { options: ratingOptions })).join('')}
                </div>
                ` : ''}
                <div class="border border-gray-300">
                    ${createSectionHeader('OTHER SYSTEMS')}
                    ${(isFourWheeler ? ['AIR CONDITIONER', 'AUDIO', 'AIR BAGS', 'PAINT WORK'] : isThreeWheeler ? ['REAR GUARD', 'AUDIO', 'PULL START LEVER', 'PAINT WORK'] : ['AIR CONDITIONER', 'AUDIO', 'UPHOLESHTRY', 'PAINT WORK']).map(key => createEditableCell(key, data.systemChecks[key], `systemChecks.${key}`, { options: ratingOptions })).join('')}
                </div>
            </div>
        </div>
        <div class="space-y-1 mb-1">
            <div class="flex gap-4 h-14">
                <div class="w-1/3 bg-blue-500 text-white flex items-center justify-center font-bold text-[10px] rounded-sm uppercase">CHASSIS NO PHOTO</div>
                <div class="photo-upload-box flex-1 border border-gray-300" onclick="triggerUpload('chassisPhoto')">
                    ${data.chassisPhoto ? `<img src="${data.chassisPhoto}" referrerPolicy="no-referrer">` : `<div class="photo-upload-label">Upload Chassis Photo</div>`}
                    <input type="file" id="chassisPhoto-input" class="hidden" onchange="handleFileSelect(event, 'chassisPhoto')">
                </div>
            </div>
            <div class="flex gap-4 h-14">
                <div class="w-1/3 bg-blue-500 text-white flex items-center justify-center font-bold text-[10px] rounded-sm uppercase">STENCIL TRACE</div>
                <div class="photo-upload-box flex-1 border border-gray-300" onclick="triggerUpload('stencilTrace')">
                    ${data.stencilTrace ? `<img src="${data.stencilTrace}" referrerPolicy="no-referrer">` : `<div class="photo-upload-label">Upload Stencil Trace</div>`}
                    <input type="file" id="stencilTrace-input" class="hidden" onchange="handleFileSelect(event, 'stencilTrace')">
                </div>
            </div>
        </div>
        <div class="flex gap-4 mb-1">
            <div class="flex-1 border-2 border-gray-300 p-1 rounded-[1px] text-[8px] leading-tight text-gray-700">
                <span class="font-bold">DISCLAIMER :</span> We are not responsible for verifying the authenticity of the associated documents of the vehicle. We are not relied on the odometer reading of any vehicle at the time of physical inspection and isnt answerable for verifying the authenticity thereof. Our organization is not responsible for any direct, indirect or exceptional damages for any misusage of this report. As there is no any standard price list for used vehicles, Valuation amount mentioned in this report is our professional opinion on the market value of the vehicle based on our standard valuation methodology & procedures. This report is based entirely on the personel inspection carried out and is issued without prejudice or favour nor bindings.
            </div>
            <div class="w-56 flex items-center justify-between">
                ${getStampAndSignature(true)}
            </div>
        </div>
        ${getPageFooter()}
    `;
    return page;
}

function createPhotoPage(photos, startIndex) {
    const page = document.createElement('div');
    page.className = 'page-break bg-white';
    
    // Calculate grid rows based on number of photos on this page
    const numPhotos = photos.length;
    const rows = Math.ceil(numPhotos / 2);
    const gridStyle = `height: 225mm; grid-template-rows: repeat(3, 1fr);`; // Keep fixed height for consistency

    page.innerHTML = `
        ${getPageHeader()}
        <div class="grid grid-cols-2 gap-4 mb-2" style="${gridStyle}">
            ${photos.map((photo, i) => {
                const globalIndex = startIndex + i;
                return `
                    <div class="photo-upload-box border border-gray-200 group relative" style="height: 100%">
                        <div class="absolute top-2 right-2 flex gap-2 no-print z-20 opacity-0 group-hover:opacity-100 transition-opacity">
                            <button onclick="removePhoto(${globalIndex})" class="bg-red-500 text-white p-1 rounded shadow-md hover:bg-red-600" title="Remove Photo">
                                <i data-lucide="trash-2" class="w-4 h-4"></i>
                            </button>
                        </div>
                        <div class="w-full h-full flex items-center justify-center cursor-pointer" onclick="triggerUpload('gridPhoto-${globalIndex}')">
                            ${photo ? `<img src="${photo}" referrerPolicy="no-referrer" style="max-height: 100%; width: 100%; object-fit: contain;">` : `<div class="photo-upload-label">Photo ${globalIndex + 1}</div>`}
                        </div>
                        <input type="file" id="gridPhoto-${globalIndex}-input" class="hidden" onchange="handleFileSelect(event, 'gridPhoto-${globalIndex}')">
                    </div>
                `;
            }).join('')}
        </div>
        <div class="flex justify-end pr-10 mb-1 relative z-10">
            <div class="w-16 h-16 rotate-[-12deg] opacity-80">
                <img src="https://res.cloudinary.com/drezjoynu/image/upload/v1771488417/stamp_t7gqwe.png" alt="Stamp" class="w-full h-full object-contain" crossOrigin="anonymous">
            </div>
        </div>
        ${getPageFooter()}
    `;
    return page;
}

function getPageHeader() {
    return `
        <div class="flex justify-between items-start mb-2 border-b border-gray-800 pb-2">
            <div class="flex items-center gap-2">
                <div class="flex items-center">
                    <div class="relative w-20 h-14 flex items-center justify-center">
                        <img src="https://res.cloudinary.com/drezjoynu/image/upload/v1771488417/logo_wia8uw.png" alt="Pronto Moto Logo" class="w-full h-full object-contain" crossOrigin="anonymous">
                    </div>
                    <div class="ml-2">
                        <h1 class="text-2xl font-bold tracking-tighter flex items-center">
                            <span style="color: #00A651">PRONTO</span>
                            <span class="mx-2" style="color: #E31E24">MOTO SERVICES</span>
                        </h1>
                    </div>
                </div>
            </div>
            <div class="text-right">
                <div class="bg-[#E31E24] text-white px-4 h-6 flex items-center justify-center font-bold text-sm rounded-[1px] mb-1">
                    VALUATION REPORT
                </div>
                <div class="text-lg font-bold text-gray-800 tracking-tight flex items-center justify-end h-7">
                    <div contenteditable="true" 
                         oninput="updateRegnNo(this.innerText, 'header')" 
                         class="regn-no-header-display bg-transparent border-none outline-none text-right font-bold w-40 focus:ring-0 p-0 h-full flex items-center justify-end"
                         data-placeholder="ENTER REG NO"
                    >
                        ${data.regnNo || ''}
                    </div>
                </div>
            </div>
        </div>
    `;
}

function getPageFooter() {
    return `
        <div class="mt-auto pt-1 border-t border-gray-300 text-center w-full bg-white z-50">
            <div class="flex flex-col items-center gap-0.5 text-[8px] text-gray-400 py-1">
                <div class="flex items-center gap-1" style="line-height: 12px">
                    <span style="font-size: 8px">🏠</span>
                    <span>Registered Address: F-1, 2-216/A, Vakalapudi, Kakinada, East Godavari Dist, Andhra Pradesh– 533005</span>
                </div>
                <div class="flex items-center gap-4" style="line-height: 12px">
                    <span>🌐 www.prontomoto.in</span>
                    <span>✉ connect@prontomoto.in</span>
                    <span>📞 0884 - 3596574</span>
                    <span>📱 +91 9885755567</span>
                </div>
            </div>
        </div>
    `;
}

function getStampAndSignature(isSmall = false) {
    const stampSize = isSmall ? 'w-16 h-16' : 'w-20 h-20';
    const sigHeight = isSmall ? 'h-6' : 'h-7';
    const textSize = isSmall ? 'text-[8px]' : 'text-[9px]';
    const nameSize = isSmall ? 'text-[9px]' : 'text-[10px]';

    return `
        <div class="flex items-start justify-between w-full mt-1">
            <div class="relative ${stampSize} flex items-center justify-center rotate-[-12deg] opacity-90 select-none pointer-events-none">
                <img src="https://res.cloudinary.com/drezjoynu/image/upload/v1771488417/stamp_t7gqwe.png" alt="Certified Stamp" class="w-full h-full object-contain" crossOrigin="anonymous">
            </div>
            <div class="text-right flex-1 pl-2">
                <div class="${textSize} font-bold text-gray-600 mb-1 leading-none mt-0">Approved by</div>
                <div class="${sigHeight} flex items-end justify-end mb-1">
                    <img src="https://res.cloudinary.com/drezjoynu/image/upload/v1771488417/signature_uzlbnn.png" alt="Signature" class="h-full object-contain" crossOrigin="anonymous">
                </div>
                <div class="border-b border-gray-800 w-full mb-1"></div>
                <div class="${nameSize} font-bold leading-none">Mahesh Garikina</div>
                <div class="${textSize} text-gray-500 leading-none">License No : 74183</div>
                <div class="${textSize} text-gray-500 leading-none">Pronto Moto Services</div>
            </div>
        </div>
    `;
}

function createEditableCell(label, value, field, options = {}) {
    const { isHeader = false, options: selectOptions, isDate = false } = options;
    const labelClass = isHeader ? "bg-[#4F81BD] text-white w-[42%]" : "bg-white text-gray-800 w-1/2";
    
    let valueHtml = '';
    if (selectOptions) {
        const isOther = value && !selectOptions.map(o => o.toUpperCase()).includes(value.toUpperCase()) && value !== '' && value !== 'OTHER';
        const showInput = isOther || value === 'OTHER';
        
        if (showInput) {
            valueHtml = `
                <div class="flex items-center w-full gap-1 h-full">
                    <input type="text" value="${isOther ? value : ''}" placeholder="Type here..." 
                        onchange="updateField('${field}', this.value); render();" 
                        class="flex-1 bg-transparent outline-none border-none focus:ring-0 p-0 h-full min-h-[24px] text-[11px] italic bg-blue-50/30"
                        autofocus
                    >
                    <button onclick="updateField('${field}', ''); render();" class="p-0.5 hover:bg-gray-100 rounded text-gray-400 no-print" title="Back to options">
                        <i data-lucide="undo-2" class="w-3 h-3"></i>
                    </button>
                </div>
            `;
        } else {
            valueHtml = `
                <select onchange="handleSelectChange(event, '${field}')" class="w-full bg-transparent outline-none border-none focus:ring-0 p-0 appearance-none cursor-pointer h-full min-h-[24px]">
                    <option value="" disabled ${!value ? 'selected' : ''}>Select</option>
                    ${selectOptions.map(opt => `<option value="${opt.toUpperCase()}" ${value.toUpperCase() === opt.toUpperCase() ? 'selected' : ''}>${opt}</option>`).join('')}
                    <option value="OTHER">OTHER</option>
                </select>
            `;
        }
    } else {
        valueHtml = `
            <div class="flex items-center w-full gap-1 h-full">
                <input type="${isDate ? 'text' : 'text'}" 
                    value="${value}" 
                    oninput="${field === 'regnNo' ? `updateRegnNo(this.value, 'table')` : `updateField('${field}', this.value)`}"
                    ${field === 'regnNo' ? 'class="regn-no-table-input flex-1 bg-transparent outline-none border-none focus:ring-0 p-0 h-full min-h-[24px]"' : 'class="flex-1 bg-transparent outline-none border-none focus:ring-0 p-0 h-full min-h-[24px]"'}
                >
                ${isDate ? `<input type="date" onchange="handleDateChange(event, '${field}')" class="w-6 h-6 opacity-0 absolute right-2 cursor-pointer">` : ''}
            </div>
        `;
    }

    return `
        <div class="editable-cell">
            <div class="editable-cell-label ${labelClass}">${label}</div>
            <div class="editable-cell-value">${valueHtml}</div>
        </div>
    `;
}

function createStatBox(label, value, field, icon) {
    return `
        <div class="flex flex-col items-center justify-center border border-gray-200 p-1">
            <div class="flex items-center gap-1 mb-1">
                <i data-lucide="${icon}" class="w-3 h-3 text-orange-600 shrink-0"></i>
                <span class="text-[10px] font-bold text-orange-600 flex items-center h-full">${label}</span>
            </div>
            <input type="text" value="${value}" onchange="updateField('${field}', this.value)" class="text-[11px] font-bold text-center w-full bg-transparent border-none outline-none h-5 flex items-center justify-center">
        </div>
    `;
}

function createSectionHeader(title) {
    return `<div class="section-header">${title}</div>`;
}

// Event Handlers
window.addPhoto = function() {
    data.gridPhotos.push('');
    render();
};

window.removePhoto = function(index) {
    if (data.gridPhotos.length <= 1) {
        data.gridPhotos[0] = '';
    } else {
        data.gridPhotos.splice(index, 1);
    }
    render();
};

window.updateRegnNo = function(value, source) {
    data.regnNo = value;
    
    // Update all header displays
    const headers = document.querySelectorAll('.regn-no-header-display');
    headers.forEach(h => {
        if (source !== 'header' || h !== document.activeElement) {
            h.innerText = value;
        }
    });
    
    // Update table input
    const tableInputs = document.querySelectorAll('.regn-no-table-input');
    tableInputs.forEach(i => {
        if (source !== 'table' || i !== document.activeElement) {
            i.value = value;
        }
    });
};

window.handleSelectChange = function(event, field) {
    const val = event.target.value;
    updateField(field, val);
    render();
};

window.updateField = function(field, value) {
    if (field.startsWith('systemChecks.')) {
        const key = field.split('.')[1];
        data.systemChecks[key] = value;
    } else if (field.startsWith('gridPhoto-')) {
        const index = parseInt(field.split('-')[1]);
        data.gridPhotos[index] = value;
    } else {
        data[field] = value;
    }
    
    // If vehicle category is updated, re-render to update Page 2 layout
    if (field === 'vehicleCategory') {
        render();
    }
};

window.handleDateChange = function(event, field) {
    const date = event.target.value;
    if (date) {
        const [y, m, d] = date.split('-');
        updateField(field, `${d}/${m}/${y}`);
        render();
    }
};

window.triggerUpload = function(id) {
    document.getElementById(`${id}-input`).click();
};

window.handleFileSelect = function(event, id) {
    const file = event.target.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = (e) => {
            updateField(id, e.target.result);
            render();
        };
        reader.readAsDataURL(file);
    }
};

// Controls
document.getElementById('video-link-input').oninput = function() {
    const val = this.value;
    data.videoLink = val;
    
    // Update the button on the page directly to avoid full re-render lag
    const btn = document.getElementById('video-btn-page1');
    if (btn) {
        const url = val ? (val.startsWith('http') ? val : 'https://' + val) : '#';
        btn.href = url;
        btn.innerHTML = `<i data-lucide="video" class="w-2 h-2"></i><span>${val ? 'VIEW VIDEO' : 'NO VIDEO LINK'}</span>`;
        btn.className = `text-[8px] px-2 py-0.5 rounded-full flex items-center gap-1 font-bold border ${val ? 'bg-[#E8F0FE] text-[#1A73E8] border-[#1A73E8]' : 'bg-gray-100 text-gray-400 border-gray-300'}`;
        initIcons();
    }
};

document.getElementById('video-visibility-toggle').onchange = function() {
    data.videoVisible = this.checked;
    render();
};

document.getElementById('download-pdf').onclick = async function() {
    if (isGenerating) return;
    isGenerating = true;
    const btn = this;
    const originalText = btn.innerHTML;
    btn.innerHTML = '<span>Generating...</span>';
    
    const element = document.getElementById('report-container');
    element.classList.add('is-pdf-generating');
    
    const opt = {
        margin: [0, 0, 0, 0],
        filename: `Valuation_Report_${data.regnNo || 'Vehicle'}.pdf`,
        image: { type: 'jpeg', quality: 1.0 },
        html2canvas: {
            scale: 2,
            useCORS: true,
            logging: false,
            letterRendering: true,
            allowTaint: true,
            backgroundColor: '#ffffff'
        },
        jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait', compress: true },
        pagebreak: { mode: 'css' }
    };

    try {
        await html2pdf().from(element).set(opt).save();
    } catch (err) {
        console.error(err);
        alert('PDF Generation Failed');
    } finally {
        element.classList.remove('is-pdf-generating');
        isGenerating = false;
        btn.innerHTML = originalText;
    }
};

document.getElementById('download-excel').onclick = function() {
    const table = document.getElementById('hidden-excel-table');
    table.innerHTML = `
        <thead><tr><th colspan="4">PRONTO MOTO SERVICES - VALUATION REPORT</th></tr></thead>
        <tbody>
            <tr><td colspan="4">REPORT INFO</td></tr>
            <tr><td>TYPE OF VAL</td><td>${data.typeOfVal}</td><td>DATE</td><td>${data.date}</td></tr>
            <tr><td>REGN NO</td><td>${data.regnNo}</td><td>REF NO</td><td>${data.refNo}</td></tr>
            <!-- Add more rows as needed -->
        </tbody>
    `;
    const workbook = XLSX.utils.table_to_book(table);
    XLSX.writeFile(workbook, `Valuation_Report_${data.regnNo || 'Vehicle'}.xlsx`);
};

document.getElementById('add-photo').onclick = () => {
    window.addPhoto();
};

document.getElementById('reset-form').onclick = function() {
    if (confirm('Reset all data?')) {
        location.reload();
    }
};

// Zoom
document.getElementById('zoom-in').onclick = () => { zoom += 0.1; updateZoom(); };
document.getElementById('zoom-out').onclick = () => { zoom = Math.max(0.5, zoom - 0.1); updateZoom(); };
document.getElementById('zoom-reset').onclick = () => { zoom = 1; updateZoom(); };

function updateZoom() {
    const el = document.getElementById('report-container');
    el.style.transform = `scale(${zoom})`;
    document.getElementById('zoom-level').textContent = `${Math.round(zoom * 100)}%`;
}

// Initial Render
render();
