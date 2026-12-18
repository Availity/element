import{j as o}from"./iframe-DPIDBWck.js";import{C as p}from"./RadioGroup-BK1ffiaI.js";import{B as m}from"./index-CNxBg9jV.js";import{P as l}from"./index-2fdj7Jec.js";import{T as n}from"./index-CxnRf0hl.js";import{c as e,d as i}from"./index-CdpkDYk8.js";import{G as d}from"./index-CpPYvARE.js";import{R as u,a as c}from"./Types-KT_38BI3.js";import{u as b,F as f}from"./index.esm-r3b3wRZM.js";import"./preload-helper-PPVm8Dsz.js";import"./FormControl-Fh7JzbpJ.js";import"./utils-DoM3o7-Q.js";import"./useFormControl-CTm-DLMZ.js";import"./generateUtilityClass-BtcU_pBl.js";import"./generateUtilityClasses-DDbjFgb8.js";import"./isMuiElement-DmQ9ksBX.js";import"./styled-CdpRYkrV.js";import"./IconButton-Cb32zzHX.js";import"./memoTheme-DBsPLnub.js";import"./createSimplePaletteValueFilter-bm0fmN_7.js";import"./ButtonBase-CNUxOkgm.js";import"./useTimeout-Ce_hDtSe.js";import"./TransitionGroupContext-sGITzTat.js";import"./useForkRef-CjOgD4uQ.js";import"./useEventCallback-Cvcn2nIi.js";import"./isFocusVisible-B8k4qzLc.js";import"./CircularProgress-BUxW8qxJ.js";import"./Tooltip-DJPXIvPn.js";import"./useTheme-BOBtT2jy.js";import"./useSlot-BZY-O9bF.js";import"./mergeSlotProps-ClqQSdZP.js";import"./useControlled-bGz3rx1x.js";import"./getReactElementRef-Bu5ztPH_.js";import"./Portal-BnIuM8fI.js";import"./utils-BfQMhbrI.js";import"./ownerDocument-DW-IO8s5.js";import"./useSlotProps-BxoN6Ngi.js";import"./Button-C0W4qkW3.js";import"./Paper-DItThqQR.js";import"./Typography-Cf-IzA9C.js";import"./index-MVgG_W0q.js";import"./index-DTOgLFp5.js";import"./faCircleArrowRight-B9UHrVR2.js";import"./faUser-BPZKYm75.js";import"./SvgIcon-Ba4eDOO_.js";import"./faCheck-1iOl5y2I.js";import"./FormLabel-h3SNShN9.js";import"./formControlState-Dq1zat_P.js";import"./Select-BLJa4uF-.js";import"./SelectFocusSourceContext-CkEzQQuS.js";import"./Popover-BMqsxUWf.js";import"./getActiveElement-CvEHRBc8.js";import"./mergeSlotProps-D3ysGMzd.js";import"./debounce-Be36O1Ab.js";import"./Modal-BLm5jJSA.js";import"./createChainedFunction-BO_9K8Jh.js";import"./contains-DSD8CO72.js";import"./Backdrop-d2KdaIXW.js";import"./Fade-DSnDEZAS.js";import"./List-BkbC1Jtw.js";import"./createSvgIcon-DmMIJ1cz.js";import"./OutlinedInput-Dhw18OvR.js";import"./FormHelperText-QQ30NCrd.js";import"./FormControlLabel-7-GNWYbP.js";import"./Switch-Hx6cVbaz.js";import"./SwitchBase-Dg3Sp_XB.js";import"./Radio-EOTy38PV.js";import"./RadioGroup-BYYGdiel.js";import"./FormGroup-DVjPfqDb.js";import"./Stack-CGeqqk3E.js";import"./styled-CFcWM8GC.js";import"./Box-C-laOXss.js";import"./Divider-DLJKMQ6T.js";import"./dividerClasses-qU9lkgJy.js";import"./Grid-H3BbQIAa.js";import"./Container-CKDHRnu-.js";const zo={title:"Form Components/Controlled Form/ControlledRadioGroup",component:p,tags:["autodocs"],argTypes:{...c,...u,required:{table:{category:"Input Props"}}},parameters:{controls:{exclude:["max","maxLength","min","minLength","pattern","validate"]}}},t={render:a=>{const r=b();return o.jsx(f,{...r,children:o.jsxs("form",{onSubmit:r.handleSubmit(s=>s),children:[o.jsxs(p,{...a,children:[o.jsx(e,{control:o.jsx(i,{}),label:"N/A",value:"N/A"}),o.jsx(e,{control:o.jsx(i,{}),label:"Yes",value:"Yes"}),o.jsx(e,{control:o.jsx(i,{}),label:"No",value:"No"})]}),o.jsxs(d,{container:!0,direction:"row",justifyContent:"space-between",marginTop:1,children:[o.jsx(m,{disabled:!r?.formState?.isSubmitSuccessful,children:"Reset",color:"secondary",onClick:()=>r.reset()}),o.jsx(m,{type:"submit",disabled:r?.formState?.isSubmitSuccessful,children:"Submit"})]}),r?.formState?.isSubmitSuccessful?o.jsxs(l,{sx:{padding:"1.5rem",marginTop:"1.5rem"},children:[o.jsx(n,{variant:"h2",children:"Submitted Values"}),o.jsx("pre",{"data-testid":"result",children:JSON.stringify(r.getValues(),null,2)})]}):null]})})},args:{name:"controlledRadioGroup",label:"Radio Group"}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  render: (args: ControlledRadioGroupProps) => {
    const methods = useForm();
    return <FormProvider {...methods}>
        <form onSubmit={methods.handleSubmit(data => data)}>
          <ControlledRadioGroup {...args}>
            <FormControlLabel control={<Radio />} label="N/A" value="N/A" />
            <FormControlLabel control={<Radio />} label="Yes" value="Yes" />
            <FormControlLabel control={<Radio />} label="No" value="No" />
          </ControlledRadioGroup>
          <Grid container direction="row" justifyContent="space-between" marginTop={1}>
            <Button disabled={!methods?.formState?.isSubmitSuccessful} children="Reset" color="secondary" onClick={() => methods.reset()} />
            <Button type="submit" disabled={methods?.formState?.isSubmitSuccessful} children="Submit" />
          </Grid>
          {methods?.formState?.isSubmitSuccessful ? <Paper sx={{
          padding: '1.5rem',
          marginTop: '1.5rem'
        }}>
              <Typography variant="h2">Submitted Values</Typography>
              <pre data-testid="result">{JSON.stringify(methods.getValues(), null, 2)}</pre>
            </Paper> : null}
        </form>
      </FormProvider>;
  },
  args: {
    name: 'controlledRadioGroup',
    label: 'Radio Group'
  }
}`,...t.parameters?.docs?.source}}};const Eo=["_ControlledRadioGroup"];export{t as _ControlledRadioGroup,Eo as __namedExportsOrder,zo as default};
