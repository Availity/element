import{r as s,j as e}from"./iframe-8FkEcT6I.js";import{a as t,T as P}from"./TablePagination-CuAVzeNa.js";import{T as l}from"./Table-CSD6G7dJ.js";import{T as d}from"./TableRow-ZHx8UKbg.js";import"./preload-helper-PPVm8Dsz.js";import"./TableCell-tcWEcEHh.js";import"./memoTheme-C2F4pzxA.js";import"./styled-BDaoPkeP.js";import"./generateUtilityClass-BtcU_pBl.js";import"./generateUtilityClasses-DDbjFgb8.js";import"./index-BAkRMoCQ.js";import"./useSlot-WMbjaIPL.js";import"./mergeSlotProps-Ded430Q7.js";import"./useForkRef-Bknt8_UT.js";import"./KeyboardArrowRight-BvsYksRp.js";import"./createSvgIcon-D8Guzyzh.js";import"./SvgIcon-B9B1nEdz.js";import"./PaginationItem-DLfPY7ip.js";import"./createSimplePaletteValueFilter-bm0fmN_7.js";import"./ButtonBase-Bw7kG6CK.js";import"./useTimeout-DwwiMoar.js";import"./TransitionGroupContext-DHwmb3MW.js";import"./useEventCallback-DQQJtGv7.js";import"./isFocusVisible-B8k4qzLc.js";import"./IconButton-C1tab3Jl.js";import"./CircularProgress-Criw4W4c.js";import"./OutlinedInput-BjGP-Xra.js";import"./useFormControl-DpOWKDro.js";import"./formControlState-Dq1zat_P.js";import"./utils-DoM3o7-Q.js";import"./ownerDocument-DW-IO8s5.js";import"./getActiveElement-CvEHRBc8.js";import"./debounce-Be36O1Ab.js";import"./MenuItem-CE1Pm5hZ.js";import"./List-D27I8x02.js";import"./SelectFocusSourceContext-CH-Ww0vm.js";import"./useSlotProps-BFl85qxR.js";import"./Popover-J7K0b-xg.js";import"./Portal-GCbVdyyR.js";import"./useTheme-BVZYpPN7.js";import"./utils-KwPREdjo.js";import"./getReactElementRef-DgKOj6Ws.js";import"./mergeSlotProps-DKwjCwS7.js";import"./Modal-B7rq_Fpd.js";import"./createChainedFunction-BO_9K8Jh.js";import"./contains-DSD8CO72.js";import"./Backdrop-C01_D4po.js";import"./Fade-jlgom09a.js";import"./Paper-DHzHN04T.js";import"./listItemIconClasses-BWL98Y3T.js";import"./listItemTextClasses-D_J2aVaO.js";import"./dividerClasses-qU9lkgJy.js";import"./Select-tvYHC6wC.js";import"./useControlled-B2Pmr-dA.js";import"./index-c0-xqsqG.js";import"./faCircleArrowRight-B9UHrVR2.js";import"./faUser-BPZKYm75.js";import"./Pagination-C2oQzgeN.js";import"./index-D42XZoZt.js";import"./index-MVgG_W0q.js";import"./index-C3D6_HTH.js";import"./Tooltip-DKN2D2rF.js";import"./Button-BJZMwRMs.js";import"./index-ziW4p0Ih.js";import"./Box-Cta2HApz.js";import"./Grid-VARx5U3o.js";import"./isMuiElement-D2ZM5MvW.js";import"./styled-WYZz314j.js";import"./Stack-XJHtI-zf.js";import"./Container-BY1_CIf8.js";import"./faCheck-1iOl5y2I.js";import"./FormLabel-Cwb6t2yW.js";import"./FormHelperText-BeW9yLYe.js";import"./FormControlLabel-N8zOGGAi.js";import"./Typography-D2aM746T.js";import"./Switch-6YNoFV6t.js";import"./SwitchBase-BzftUbGZ.js";import"./Radio-C3ztVVU7.js";import"./RadioGroup-Djq15siS.js";import"./FormGroup-CIUamxwX.js";import"./Divider-DmuAAuDs.js";import"./Table-E49Lx-36.js";import"./TableRow-B9jpX6mj.js";const Mr={title:"Components/Table/TablePagination",component:t,tags:["autodocs"],args:{component:"div",count:50,page:0,rowsPerPage:10,rowsPerPageOptions:[5,10,25,{value:-1,label:"all"}],onPageChange:()=>null},parameters:{controls:{exclude:["align","padding","sortDirection","scope","size","variant"]}}},a={render:r=>{const[m,o]=s.useState(r.page);return s.useEffect(()=>{o(r.page)},[r.page]),e.jsx(t,{...r,page:m,onPageChange:(c,g)=>{o(g)}})}},p={render:r=>{const[m,o]=s.useState(r.page);return s.useEffect(()=>{o(r.page)},[r.page]),e.jsx(l,{role:"presentation",children:e.jsx(P,{children:e.jsx(d,{children:e.jsx(t,{...r,page:m,onPageChange:(c,g)=>{o(g)}})})})})},args:{component:void 0}},i={render:r=>e.jsx(t,{...r}),args:{rowsPerPageOptions:[]}},n={render:r=>e.jsx(t,{...r}),args:{rowsPerPage:-1,rowsPerPageOptions:[-1]}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  render: (args: TablePaginationProps) => {
    const [page, setPage] = useState(args.page);
    useEffect(() => {
      setPage(args.page);
    }, [args.page]);
    return <TablePagination {...args} page={page} onPageChange={(event, page) => {
      setPage(page);
    }} />;
  }
}`,...a.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  render: (args: TablePaginationProps) => {
    const [page, setPage] = useState(args.page);
    useEffect(() => {
      setPage(args.page);
    }, [args.page]);
    return <Table role="presentation">
        <TableFooter>
          <TableRow>
            <TablePagination {...args} page={page} onPageChange={(event, page) => {
            setPage(page);
          }} />
          </TableRow>
        </TableFooter>
      </Table>;
  },
  args: {
    component: undefined
  }
}`,...p.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  render: (args: TablePaginationProps) => <TablePagination {...args} />,
  args: {
    rowsPerPageOptions: []
  }
}`,...i.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  render: (args: TablePaginationProps) => <TablePagination {...args} />,
  args: {
    rowsPerPage: -1,
    rowsPerPageOptions: [-1]
  }
}`,...n.parameters?.docs?.source}}};const Nr=["_TablePagination","_AsPartOfTable","_FixedRowsPerPage","_ShowAll"];export{p as _AsPartOfTable,i as _FixedRowsPerPage,n as _ShowAll,a as _TablePagination,Nr as __namedExportsOrder,Mr as default};
